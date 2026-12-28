import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TRPCError } from '@trpc/server';
import { createCipheriv, randomBytes } from 'node:crypto';

@Injectable()
export class AuthApiService {
  constructor(private readonly config: ConfigService) {}

  private async request(path: string, init?: RequestInit): Promise<Response> {
    const baseUrl = this.config.getOrThrow<string>('AUTH_API_URL');
    try {
      return await fetch(`${baseUrl}${path}`, {
        ...init,
        signal: AbortSignal.timeout(10_000),
      });
    } catch (cause) {
      throw this.unavailable(cause);
    }
  }

  private unavailable(cause?: unknown): TRPCError {
    return new TRPCError({
      code: 'BAD_GATEWAY',
      message: 'Falha na comunicação com o servidor de autenticação',
      cause,
    });
  }

  private async getKey(): Promise<Buffer> {
    const response = await this.request('/v2/GerarChave');
    if (!response.ok) throw this.unavailable();
    return Buffer.from((await response.text()).trim(), 'base64');
  }

  /** AES-CBC + PKCS7, retornando base64(iv + dados), como no exemplo em Python */
  private encrypt(password: string, key: Buffer): string {
    const iv = randomBytes(16);
    // chave de 16, 24 ou 32 bytes define AES-128, 192 ou 256
    const cipher = createCipheriv(`aes-${key.length * 8}-cbc`, key, iv);
    const data = Buffer.concat([cipher.update(password, 'utf8'), cipher.final()]);
    return Buffer.concat([iv, data]).toString('base64');
  }

  /** true se a API aceitar as credenciais */
  async validate(username: string, password: string): Promise<boolean> {
    const key = await this.getKey();
    const response = await this.request('/v3/LoginMinhaEmpresa', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        usuario: username,
        senha: this.encrypt(password, key),
        codSistema: Number(this.config.getOrThrow('AUTH_COD_SISTEMA')),
      }),
    });
    if (response.status >= 500) throw this.unavailable();
    return response.status === 200;
  }
}
