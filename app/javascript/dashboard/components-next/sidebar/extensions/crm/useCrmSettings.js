import { reactive } from 'vue';
import crmSettingsAPI from 'dashboard/api/crmSettings';

const settingsCache = reactive({});
const loadingAccounts = new Set();

const emptySettings = {
  kanban_url: '',
  cadastros_url: '',
  agentes_url: '',
};

const normalizeSettings = data => ({
  kanban_url: data?.kanban_url || '',
  cadastros_url: data?.cadastros_url || '',
  agentes_url: data?.agentes_url || '',
});

export function getCrmSettings(accountId) {
  if (!accountId) {
    return emptySettings;
  }

  if (!settingsCache[accountId] && !loadingAccounts.has(accountId)) {
    loadingAccounts.add(accountId);

    crmSettingsAPI
      .get()
      .then(response => {
        settingsCache[accountId] = normalizeSettings(response.data);
      })
      .catch(() => {
        settingsCache[accountId] = emptySettings;
      })
      .finally(() => {
        loadingAccounts.delete(accountId);
      });
  }

  return settingsCache[accountId] || emptySettings;
}
