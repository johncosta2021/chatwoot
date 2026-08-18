<script setup>
import { onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import NextInput from 'dashboard/components-next/input/Input.vue';
import NextButton from 'dashboard/components-next/button/Button.vue';

import crmSettingsAPI from 'dashboard/api/crmSettings';

const { t } = useI18n();

const kanbanUrl = ref('');
const cadastrosUrl = ref('');
const agentesUrl = ref('');

const isLoading = ref(true);
const isSaving = ref(false);
const saveSuccess = ref(false);
const errorMessage = ref('');

const loadSettings = async () => {
  try {
    isLoading.value = true;
    errorMessage.value = '';

    const response = await crmSettingsAPI.get();

    kanbanUrl.value = response.data.kanban_url || '';
    cadastrosUrl.value = response.data.cadastros_url || '';
    agentesUrl.value = response.data.agentes_url || '';
  } catch {
    errorMessage.value = 'Não foi possível carregar as configurações do CRM.';
  } finally {
    isLoading.value = false;
  }
};

const saveSettings = async () => {
  try {
    isSaving.value = true;
    saveSuccess.value = false;
    errorMessage.value = '';

    await crmSettingsAPI.update({
      kanban_url: kanbanUrl.value,
      cadastros_url: cadastrosUrl.value,
      agentes_url: agentesUrl.value,
    });

    saveSuccess.value = true;

    setTimeout(() => {
      saveSuccess.value = false;
    }, 3000);
  } catch {
    errorMessage.value = 'Não foi possível salvar as configurações do CRM.';
  } finally {
    isSaving.value = false;
  }
};

onMounted(() => {
  loadSettings();
});
</script>

<template>
  <div class="mt-6">
    <div v-if="isLoading" class="text-sm text-slate-600">
      {{ t('CRM.CARREGANDO') }}
    </div>

    <form v-else @submit.prevent="saveSettings">
      <div class="space-y-6">
        <NextInput
          v-model="kanbanUrl"
          label="URL do Kanban"
          type="url"
          placeholder="https://seu-kanban.com"
          hint="Endereço do sistema de Kanban utilizado pela conta."
        />

        <NextInput
          v-model="cadastrosUrl"
          label="URL de Cadastros"
          type="url"
          placeholder="https://seu-sistema.com/cadastros"
        />

        <NextInput
          v-model="agentesUrl"
          label="URL de IA Agentes"
          type="url"
          placeholder="https://seu-sistema.com/agentes"
        />

        <div v-if="errorMessage" class="text-sm text-red-600">
          {{ errorMessage }}
        </div>

        <div v-if="saveSuccess" class="text-sm text-green-600">
          {{ t('CRM.SALVO_COM_SUCESSO') }}
        </div>

        <NextButton blue :is-loading="isSaving" type="submit">
          {{ t('CRM.SALVAR') }}
        </NextButton>
      </div>
    </form>
  </div>
</template>
