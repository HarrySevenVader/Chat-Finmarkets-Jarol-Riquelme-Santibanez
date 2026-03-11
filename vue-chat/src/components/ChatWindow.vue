<script setup lang="ts">
import MessageList from './MessageList.vue'
import MessageInput from './MessageInput.vue'
</script>

<template>
  <div class="chat-card">
    <MessageList />
    <MessageInput />
  </div>
</template>

<style scoped>
.chat-card {
  display: flex;
  flex-direction: column;
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-card);
  overflow: hidden;
  flex: 1;
  min-height: 0;
}
</style>
