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
  height: 400px;
  overflow-y: auto;
  border: 1px solid rgba(0, 0, 0, 0.15);
  border-radius: 10px;
  padding: 12px;
  background: #aaff45;
}

.empty {
  color: #5a8a65;
}
</style>
