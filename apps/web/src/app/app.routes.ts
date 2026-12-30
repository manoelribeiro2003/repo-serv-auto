import { Home } from './home/home';
import { CadastroPlastisol } from './automations/fabrica-1/engenharia/cadastro-plastisol/cadastro-plastisol';

import { AppRoute } from './shared/utils/navigation/navigation';
import { VisaoGeral } from './automations/fabrica-3/matrizaria/visao-geral/visao-geral';
import { Matrizes } from './automations/fabrica-3/matrizaria/matrizes/matrizes';

export const routes: AppRoute[] = [
  {
    path: '',
    component: Home,
    data: {
      title: 'Home',
    },
  },
  {
    path: 'cadastro-plastisol',
    component: CadastroPlastisol,
    data: {
      title: 'Cadastro Plastisol',
      sidebarTitle: 'Cadastro Plastisol',
      showOnHome: true,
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
  },
  {
    path: 'matrizaria-fab-3',
    data: {
      title: 'Matrizaria FAB 3',
    },
    children: [
      {
        path: '',
        redirectTo: 'visao-geral',
        pathMatch: 'full',
      },
      {
        path: 'visao-geral',
        component: VisaoGeral,
        data: {
          title: 'Visão Geral de Matrizes',
          sidebarTitle: 'Visão Geral',
          showOnHome: true,
          description: 'Mostra informações sobre matrizes da Fábrica 3.',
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
      },
      {
        path: 'matrizes',
        component: Matrizes,
        data: {
          title: 'Tabela das matrizes da Fab. 3',
          sidebarTitle: 'Matrizes',
          showOnHome: true,
          description: 'Mostra tabela com todas as matrizes da fábrica 3.',
          steps: [],
        },
      },
    ],
  },
];
