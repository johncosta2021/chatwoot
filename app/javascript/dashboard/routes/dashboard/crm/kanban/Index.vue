<script setup>
import { ref, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';

import { getCrmSettings } from 'dashboard/components-next/sidebar/extensions/crm/useCrmSettings';
import ExternalApp from '../components/ExternalApp.vue';

const { t } = useI18n();

const kanbanUrl = ref('');

onMounted(() => {
  const { kanban_url } = getCrmSettings();
  kanbanUrl.value = kanban_url;
});
</script>

<template>
  <ExternalApp :url="kanbanUrl" :title="t('CRM.KANBAN')" />
</template>
