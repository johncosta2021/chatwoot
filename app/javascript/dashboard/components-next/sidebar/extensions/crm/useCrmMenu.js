import { getCrmSettings } from './useCrmSettings';

export function useCrmMenu({ accountScopedRoute, accountId }) {
  const crmSettings = getCrmSettings(accountId.value);

  const children = [];

  if (crmSettings.kanban_url) {
    children.push({
      name: 'Kanban',
      label: 'Kanban',
      to: accountScopedRoute('crm_kanban'),
    });
  }

  if (crmSettings.cadastros_url) {
    children.push({
      name: 'Cadastros',
      label: 'Cadastros',
      to: accountScopedRoute('crm_cadastros'),
    });
  }

  if (crmSettings.agentes_url) {
    children.push({
      name: 'IAAgentes',
      label: 'IA Agentes',
      to: accountScopedRoute('crm_agentes'),
    });
  }

  children.push({
    name: 'Config',
    label: 'Configurações',
    to: accountScopedRoute('crm_settings_index'),
  });

  return {
    name: 'CRM',
    label: 'CRM',
    icon: 'i-lucide-briefcase',
    children,
  };
}
