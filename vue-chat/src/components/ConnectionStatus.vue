<script setup lang="ts">
import { useChatStore } from '../stores/ChatStore'

const chat = useChatStore()
</script>

<template>
  <div class="status">
    Estado del servidor:
    <span :class="chat.isConnected ? 'connected' : 'disconnected'">
      {{ chat.isConnected ? 'Conectado' : 'Desconectado' }}
    </span>
  </div>
</template>

<style scoped>
.status {
  margin-bottom: 10px;
  font-weight: bold;
}

.connected {
  color: green;
}

.disconnected {
  color: red;
}

.error {
  color: red;
  font-size: 0.85rem;
  margin-left: 8px;
}
</style>
