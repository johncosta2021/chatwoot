<script setup>
import { ref, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';

import crmSettingsAPI from 'dashboard/api/crmSettings';
import ExternalApp from '../components/ExternalApp.vue';

const { t } = useI18n();

const agentesUrl = ref('');

const loadSettings = async () => {
  try {
    const response = await crmSettingsAPI.get();
    agentesUrl.value = response.data.agentes_url || '';
  } catch {
    agentesUrl.value = '';
  }
};

onMounted(loadSettings);
</script>

<template>
  <ExternalApp :url="agentesUrl" :title="t('CRM.IA_AGENTES')" />
</template>
