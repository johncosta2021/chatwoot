import { ROLES } from 'dashboard/constants/permissions.js';

export const routes = [
  {
    path: 'crm',
    component: () => import('./Layout.vue'),
    meta: {
      permissions: [...ROLES],
    },
    children: [
      {
        path: '',
        name: 'crm_kanban',
        component: () => import('./kanban/Index.vue'),
      },
      {
        path: 'cadastros',
        name: 'crm_cadastros',
        component: () => import('./cadastros/Index.vue'),
      },
      {
        path: 'agentes',
        name: 'crm_agentes',
        component: () => import('./agentes/Index.vue'),
      },
      {
        path: 'config',
        name: 'crm_config',
        component: () => import('./configuracoes/Index.vue'),
      },
    ],
  },
];
