import { DecimalPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { ZardButtonComponent } from '@/shared/components/button';
import { ZardCardImports } from '@/shared/components/card';

interface Matriz {
  id: string;
  codigo: string;
  modelo: string;
  descricao: string;
  deposito: string;
  quantidade: number;
  status: 'correto' | 'divergente';
}

@Component({
  selector: 'app-matrizes',
  imports: [DecimalPipe, FormsModule, ZardButtonComponent, ZardCardImports],
  templateUrl: './matrizes.html',
})
export class Matrizes {
  readonly pesquisa = signal('');
  readonly depositoSelecionado = signal('');
  readonly statusSelecionado = signal('');

  readonly paginaAtual = signal(1);
  readonly itensPorPagina = 10;

  readonly matrizes = signal<Matriz[]>([
    {
      id: '1',
      codigo: '100245',
      modelo: 'M001',
      descricao: 'Matriz cabedal',
      deposito: 'Depósito 1',
      quantidade: 4,
      status: 'correto',
    },
    {
      id: '2',
      codigo: '100246',
      modelo: 'M001',
      descricao: 'Matriz lingueta',
      deposito: 'Depósito 2',
      quantidade: 2,
      status: 'divergente',
    },
    {
      id: '3',
      codigo: '100320',
      modelo: 'M002',
      descricao: 'Matriz gaspea interna',
      deposito: 'Depósito 1',
      quantidade: 8,
      status: 'correto',
    },
    {
      id: '4',
      codigo: '100455',
      modelo: 'M003',
      descricao: 'Matriz gaspea externa',
      deposito: 'Depósito 3',
      quantidade: 3,
      status: 'divergente',
    },
  ]);

  readonly depositos = computed(() =>
    [...new Set(this.matrizes().map((matriz) => matriz.deposito))].sort(),
  );

  readonly matrizesFiltradas = computed(() => {
    const pesquisa = this.pesquisa().trim().toLowerCase();
    const deposito = this.depositoSelecionado();
    const status = this.statusSelecionado();

    return this.matrizes().filter((matriz) => {
      const correspondePesquisa =
        matriz.codigo.toLowerCase().includes(pesquisa) ||
        matriz.modelo.toLowerCase().includes(pesquisa) ||
        matriz.descricao.toLowerCase().includes(pesquisa);

      const correspondeDeposito = !deposito || matriz.deposito === deposito;

      const correspondeStatus = !status || matriz.status === status;

      return correspondePesquisa && correspondeDeposito && correspondeStatus;
    });
  });

  readonly totalPaginas = computed(() =>
    Math.max(1, Math.ceil(this.matrizesFiltradas().length / this.itensPorPagina)),
  );

  readonly matrizesPaginadas = computed(() => {
    const inicio = (this.paginaAtual() - 1) * this.itensPorPagina;

    return this.matrizesFiltradas().slice(inicio, inicio + this.itensPorPagina);
  });

  atualizarPesquisa(valor: string): void {
    this.pesquisa.set(valor);
    this.paginaAtual.set(1);
  }

  atualizarDeposito(valor: string): void {
    this.depositoSelecionado.set(valor);
    this.paginaAtual.set(1);
  }

  atualizarStatus(valor: string): void {
    this.statusSelecionado.set(valor);
    this.paginaAtual.set(1);
  }

  limparFiltros(): void {
    this.pesquisa.set('');
    this.depositoSelecionado.set('');
    this.statusSelecionado.set('');
    this.paginaAtual.set(1);
  }

  paginaAnterior(): void {
    if (this.paginaAtual() > 1) {
      this.paginaAtual.update((pagina) => pagina - 1);
    }
  }

  proximaPagina(): void {
    if (this.paginaAtual() < this.totalPaginas()) {
      this.paginaAtual.update((pagina) => pagina + 1);
    }
  }

  consultarMatriz(matriz: Matriz): void {
    console.log('Matriz selecionada:', matriz);
  }
}
