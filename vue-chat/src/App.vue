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
  <h1>Chat en tiempo real</h1>
  <ConnectionStatus />
  <p>Usuarios conectados: {{ chat.users }}</p>
  <ChatWindow />
</template>

