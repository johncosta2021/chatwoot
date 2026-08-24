<script setup>
import { ref, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';

import { getCrmSettings } from 'dashboard/components-next/sidebar/extensions/crm/useCrmSettings';
import ExternalApp from '../components/ExternalApp.vue';

const { t } = useI18n();

const cadastrosUrl = ref('');

onMounted(() => {
  const { cadastros_url } = getCrmSettings();
  cadastrosUrl.value = cadastros_url;
});
</script>

<template>
  <ExternalApp :url="cadastrosUrl" :title="t('CRM.CADASTROS')" />
</template>
