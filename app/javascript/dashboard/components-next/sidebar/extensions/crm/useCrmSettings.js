const getCrmConfig = () => window.globalConfig || {};

export function getCrmSettings() {
  const config = getCrmConfig();

  return {
    kanban_url: config.CRM_KANBAN_URL || '',
    cadastros_url: config.CRM_CADASTROS_URL || '',
    agentes_url: config.CRM_AGENTES_URL || '',
  };
}
