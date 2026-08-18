<script setup>
import { onMounted, onUnmounted, ref } from 'vue';

import { useMapGetter } from 'dashboard/composables/store';

defineProps({
  url: {
    type: String,
    default: '',
  },
  title: {
    type: String,
    default: 'Aplicação',
  },
});

const iframeRef = ref(null);

const currentUser = useMapGetter('getCurrentUser');

const sendContext = () => {
  if (!iframeRef.value?.contentWindow) {
    return;
  }

  const agent = currentUser.value;

  const eventData = {
    event: 'appContext',
    data: {
      currentAgent: agent
        ? {
            id: agent.id,
            name: agent.name,
            email: agent.email,
            account_id: agent.account_id,
          }
        : null,
      conversation: null,
      contact: null,
    },
  };

  iframeRef.value.contentWindow.postMessage(JSON.stringify(eventData), '*');
};

const handleMessage = event => {
  if (event.data === 'chatwoot-dashboard-app:fetch-info') {
    sendContext();
  }
};

const handleIframeLoad = () => {
  sendContext();
};

onMounted(() => {
  window.addEventListener('message', handleMessage);
});

onUnmounted(() => {
  window.removeEventListener('message', handleMessage);
});
</script>

<template>
  <div class="flex flex-col h-full min-h-0">
    <div
      class="flex items-center justify-between px-4 py-3 border-b border-n-slate-4 bg-n-slate-1"
    >
      <h1 class="text-sm font-medium text-n-slate-12">
        {{ title }}
      </h1>

      <a
        v-if="url"
        :href="url"
        target="_blank"
        rel="noopener noreferrer"
        class="text-sm text-n-brand hover:underline"
      >
        {{ $t('CRM.OPEN_NEW_TAB') }}
      </a>
    </div>

    <div v-if="url" class="flex-1 min-h-0">
      <iframe
        ref="iframeRef"
        :src="url"
        :title="title"
        class="w-full h-full border-0"
        allow="clipboard-read; clipboard-write"
        @load="handleIframeLoad"
      />
    </div>

    <div
      v-else
      class="flex flex-1 items-center justify-center text-sm text-n-slate-10"
    >
      {{ $t('CRM.NO_URL_CONFIGURED') }}
    </div>
  </div>
</template>
