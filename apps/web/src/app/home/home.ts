import { ZardButtonComponent } from '@/shared/components/button';
import { ZardCardImports } from '@/shared/components/card';
import { Component } from '@angular/core';
import { NgIcon } from '@ng-icons/core';

type step = {
  title: string;
};

type automation = {
  title: string;
  description: string;
  steps: step[];
};

@Component({
  imports: [ZardCardImports, ZardButtonComponent, NgIcon],
  selector: 'app-home',
  templateUrl: './home.html',
})
export class Home {
  readonly featureName = 'Scheduled reports';
  readonly automations: automation[] = [
    {
      title: 'Cadastro Plastisol',
      description:
        'Altera informações de cadastro de componentes plastisol para a mesma ref. de matriz.',
      steps: [
        {
          title: 'Busca componentes com a mesma ref. matriz no TOTVS.',
        },
        {
          title: 'Altera informação de tempo ciclo.',
        },
        {
          title: 'Altera informação de efetivos.',
        },
      ],
    },
    {
      title: 'Matrizaria FAB 3',
      description: 'Mostra informações sobre matrizes da Fábrica 3',
      steps: [
        {
          title: 'Mostra matrizes para cada depósito.',
        },
        {
          title: 'Mostra matrizes dentro da PQP.',
        },
        {
          title: 'Mostra matrizes do dia com base na carga pendente.',
        },
        {
          title: 'Realiza cadastro e movimentação de matrizes.',
        },
      ],
    },
  ];
}
