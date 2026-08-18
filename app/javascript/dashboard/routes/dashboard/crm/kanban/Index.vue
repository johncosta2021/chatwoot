<script setup>
import { ref, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';

import crmSettingsAPI from 'dashboard/api/crmSettings';
import ExternalApp from '../components/ExternalApp.vue';

const { t } = useI18n();

const kanbanUrl = ref('');

const loadSettings = async () => {
  try {
    const response = await crmSettingsAPI.get();
    kanbanUrl.value = response.data.kanban_url || '';
  } catch {
    kanbanUrl.value = '';
  }
};

onMounted(loadSettings);
</script>

<template>
  <ExternalApp :url="kanbanUrl" :title="t('CRM.KANBAN')" />
</template>
