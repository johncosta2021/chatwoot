<script setup>
import { ref, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';

import { getCrmSettings } from 'dashboard/components-next/sidebar/extensions/crm/useCrmSettings';
import ExternalApp from '../components/ExternalApp.vue';

const { t } = useI18n();

const agentesUrl = ref('');

onMounted(() => {
  const { agentes_url } = getCrmSettings();
  agentesUrl.value = agentes_url;
});
</script>

<template>
  <ExternalApp :url="agentesUrl" :title="t('CRM.IA_AGENTES')" />
</template>
