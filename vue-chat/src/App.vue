<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { useChatStore } from './stores/ChatStore'
import ConnectionStatus from './components/ConnectionStatus.vue'
import ChatWindow from './components/ChatWindow.vue'

const chat = useChatStore()

onMounted(() => chat.connect())
onUnmounted(() => chat.disconnect())
</script>

<template>
  <div class="app-shell">
    <header class="app-header">
      <h1 class="app-title">Chat en tiempo real</h1>
      <div class="app-meta">
        <ConnectionStatus />
        <span class="user-count">
          <span class="user-count-icon">👥</span>
          {{ chat.users }} conectados
        </span>
      </div>
    </header>
    <ChatWindow />
  </div>
</template>

<style scoped>
.app-shell {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  min-height: calc(100vh - 4rem);
}

.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--color-border);
}

.app-title {
  font-size: 1.75rem;
  font-weight: 800;
  color: var(--color-accent);
  letter-spacing: -0.02em;
  text-shadow: var(--shadow-glow);
}

.app-meta {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.user-count {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.85rem;
  color: var(--color-text-muted);
  background: var(--color-accent-dim);
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
  font-weight: 500;
}

.user-count-icon {
  font-size: 0.95rem;
}
</style>

