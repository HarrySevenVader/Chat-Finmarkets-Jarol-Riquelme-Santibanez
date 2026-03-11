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
  gap: 0.5rem;
  padding: 0.85rem 1rem;
  background: var(--color-bg-secondary);
  border-top: 1px solid var(--color-border);
}

.input-row input {
  flex: 1;
  background: var(--color-surface);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 0.6rem 0.85rem;
  font-size: 0.9rem;
  font-family: inherit;
  transition: border-color 0.2s, box-shadow 0.2s;
  outline: none;
}

.input-row input:focus {
  border-color: var(--color-accent);
  box-shadow: 0 0 0 2px var(--color-accent-dim);
}

.input-row input::placeholder {
  color: var(--color-text-muted);
  opacity: 0.6;
}

.input-row input:first-child {
  flex: 0 0 160px;
}

.input-row button {
  background: var(--color-accent);
  color: var(--color-text-on-accent);
  border: none;
  border-radius: var(--radius-sm);
  padding: 0.6rem 1.25rem;
  font-size: 0.9rem;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
  transition: background-color 0.2s, transform 0.1s, box-shadow 0.2s;
  white-space: nowrap;
}

.input-row button:hover {
  background: #bfff6e;
  box-shadow: var(--shadow-glow);
}

.input-row button:active {
  transform: scale(0.97);
}

.input-row button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}
</style>
