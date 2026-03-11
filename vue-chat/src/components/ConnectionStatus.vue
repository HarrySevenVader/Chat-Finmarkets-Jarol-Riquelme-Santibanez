<script setup lang="ts">
import { useChatStore } from '../stores/ChatStore'

const chat = useChatStore()
</script>

<template>
  <div class="status" :class="chat.isConnected ? 'status--connected' : 'status--disconnected'">
    <span class="status-dot"></span>
    <span class="status-label">
      {{ chat.isConnected ? 'Conectado' : 'Desconectado' }}
    </span>
  </div>
</template>

<style scoped>
.status {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
}

.status--connected {
  background: rgba(81, 207, 102, 0.12);
}

.status--disconnected {
  background: rgba(255, 107, 107, 0.12);
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.status--connected .status-dot {
  background: var(--color-success);
  box-shadow: 0 0 6px var(--color-success);
}

.status--disconnected .status-dot {
  background: var(--color-danger);
  box-shadow: 0 0 6px var(--color-danger);
}

.status--connected .status-label {
  color: var(--color-success);
}

.status--disconnected .status-label {
  color: var(--color-danger);
}
</style>
