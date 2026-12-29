import { readFile } from 'node:fs/promises';
import * as XLSX from 'xlsx';
/**
 *
 * @param caminho Caminho da planilha Base Geral
 * @param aba Nome da aba onde tem os dados da PQP
 * @param colunas Array de strings com os nomes das colunas
 * @returns
 */
export async function lerPlanilha<const T extends readonly string[]>(
  caminho: string,
  aba: string,
  colunas: T,
): Promise<Record<T[number], unknown>[]> {
  try {
    const arquivo = await readFile(caminho);

    const workbook = XLSX.read(arquivo, {
      type: 'buffer',
    });

    const worksheet = workbook.Sheets[aba];

    if (!worksheet) {
      throw new Error(`A aba "${aba}" não foi encontrada.`);
    }

    const linhas = XLSX.utils.sheet_to_json<Record<string, unknown>>(
      worksheet,
      {
        defval: null,
      },
    );

    return linhas.map((linha) => {
      return Object.fromEntries(
        colunas.map((coluna) => [coluna, linha[coluna]]),
      ) as Record<T[number], unknown>;
    });
  } catch (error) {
    console.error('[Importação] Erro ao ler planilha:', error);
    throw error;
  }
}
