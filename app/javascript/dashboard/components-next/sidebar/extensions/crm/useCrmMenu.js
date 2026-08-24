import { getCrmSettings } from './useCrmSettings';

export function useCrmMenu({ accountScopedRoute }) {
  const crmSettings = getCrmSettings();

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

  return {
    name: 'CRM',
    label: 'CRM',
    icon: 'i-lucide-briefcase',
    children,
  };
}
