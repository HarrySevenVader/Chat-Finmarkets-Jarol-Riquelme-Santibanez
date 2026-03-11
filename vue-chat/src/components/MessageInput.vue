<script setup lang="ts">
import { ref } from 'vue'
import { useChatStore } from '../stores/ChatStore'

const chat = useChatStore()
const text = ref('')

const handleSend = () => {
  if (!text.value.trim()) return
  chat.sendMessage(text.value)
  text.value = ''
}

const handleKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Enter') handleSend()
}
</script>

<template>
  <div class="input-row">
    <input
      :value="chat.user"
      @input="chat.setUser(($event.target as HTMLInputElement).value)"
      placeholder="Tu nombre"
    />
    <input
      v-model="text"
      @keydown="handleKeyDown"
      placeholder="Escribe un mensaje..."
    />
    <button @click="handleSend">Enviar</button>
  </div>
</template>

<style scoped>
.input-row {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}
</style>
