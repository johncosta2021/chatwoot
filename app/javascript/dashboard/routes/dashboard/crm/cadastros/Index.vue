<script setup>
import { ref, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';

import crmSettingsAPI from 'dashboard/api/crmSettings';
import ExternalApp from '../components/ExternalApp.vue';

const { t } = useI18n();

const cadastrosUrl = ref('');

const loadSettings = async () => {
  try {
    const response = await crmSettingsAPI.get();
    cadastrosUrl.value = response.data.cadastros_url || '';
  } catch {
    cadastrosUrl.value = '';
  }
};

onMounted(loadSettings);
</script>

<template>
  <ExternalApp :url="cadastrosUrl" :title="t('CRM.CADASTROS')" />
</template>
