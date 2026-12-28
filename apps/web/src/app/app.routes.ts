import { Home } from './home/home';
import { CadastroPlastisol } from './automations/fabrica-1/engenharia/cadastro-plastisol/cadastro-plastisol';
import { VerMatrizesFab3 } from './automations/fabrica-3/matrizaria/ver-matrizes-fab-3/ver-matrizes-fab-3';
import { CadastrarMatrizFab3 } from './automations/fabrica-3/matrizaria/cadastrar-matriz-fab-3/cadastrar-matriz-fab-3';

import { AppRoute } from './shared/utils/navigation/navigation';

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
        redirectTo: 'ver-matrizes',
        pathMatch: 'full',
      },
      {
        path: 'ver-matrizes',
        component: VerMatrizesFab3,
        data: {
          title: 'Ver Matrizes Fab 3',
          sidebarTitle: 'Ver matrizes',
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
        path: 'cadastrar-matriz',
        component: CadastrarMatrizFab3,
        data: {
          title: 'Cadastrar Matriz Fab 3',
          sidebarTitle: 'Cadastrar matriz',
          showOnHome: false,
          description: 'Cadastra matrizes na base da matrizaria FAB 3.',
          steps: [
            {
              title: 'Insere dados nos depósitos interno e externo.',
            },
          ],
        },
      },
    ],
  },
];
