<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import { useChatStore } from '../stores/ChatStore'
import MessageItem from './MessageItem.vue'

const chat = useChatStore()
const containerRef = ref<HTMLElement | null>(null)

watch(
  () => chat.messages.length,
  async () => {
    await nextTick()
    if (containerRef.value) {
      containerRef.value.scrollTop = containerRef.value.scrollHeight
    }
  }
)
</script>

<template>
  <div ref="containerRef" class="message-container">
    <MessageItem
      v-for="msg in chat.messages"
      :key="msg.id"
      :message="msg"
    />
    <p v-if="chat.messages.length === 0" class="empty">No hay mensajes aún.</p>
  </div>
</template>

<style scoped>
.message-container {
  flex: 1;
  min-height: 350px;
  max-height: 500px;
  overflow-y: auto;
  padding: 1rem 1.25rem;
  background: var(--color-surface);
  scroll-behavior: smooth;
}

.message-container::-webkit-scrollbar {
  width: 6px;
}

.message-container::-webkit-scrollbar-track {
  background: transparent;
}

.message-container::-webkit-scrollbar-thumb {
  background: var(--color-accent-dim);
  border-radius: 3px;
}

.message-container::-webkit-scrollbar-thumb:hover {
  background: rgba(170, 255, 69, 0.3);
}

.empty {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: var(--color-text-muted);
  font-size: 0.95rem;
  font-style: italic;
  opacity: 0.7;
}
</style>
