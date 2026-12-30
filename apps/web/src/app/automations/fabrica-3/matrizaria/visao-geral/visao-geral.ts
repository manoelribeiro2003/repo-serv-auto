import { ZardButtonComponent } from '@/shared/components/button';
import { ZardCardImports } from '@/shared/components/card';
import { DecimalPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [DecimalPipe, RouterLink, ZardButtonComponent, ZardCardImports],
  selector: 'app-visao-geral',
  templateUrl: './visao-geral.html',
})
export class VisaoGeral {
  readonly indicadores = signal([
    {
      titulo: 'Total de matrizes',
      valor: 12450,
      descricao: 'Matrizes cadastradas',
    },
    {
      titulo: 'Matrizes divergentes',
      valor: 187,
      descricao: 'Fora do depósito esperado',
    },
    {
      titulo: 'Movimentações pendentes',
      valor: 43,
      descricao: 'Aguardando transferência',
    },
    {
      titulo: 'Depósitos monitorados',
      valor: 4,
      descricao: 'Com estoque registrado',
    },
  ]);

  readonly depositos = signal([
    {
      nome: 'Depósito 1',
      total: 3250,
      divergentes: 82,
    },
    {
      nome: 'Depósito 2',
      total: 2800,
      divergentes: 65,
    },
    {
      nome: 'Depósito 3',
      total: 4100,
      divergentes: 40,
    },
    {
      nome: 'Depósito 4',
      total: 2300,
      divergentes: 0,
    },
  ]);

  readonly importacoes = signal([
    {
      descricao: 'Base geral',
      data: '29/12/2026 14:30',
      status: 'Concluído',
    },
    {
      descricao: 'Estoque dos depósitos',
      data: '29/12/2026 14:35',
      status: 'Concluído',
    },
  ]);

  calcularPercentual(divergentes: number, total: number): number {
    if (total === 0) {
      return 0;
    }

    return (divergentes / total) * 100;
  }
}
