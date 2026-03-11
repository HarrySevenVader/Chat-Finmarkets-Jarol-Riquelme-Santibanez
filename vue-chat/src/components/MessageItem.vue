<script setup lang="ts">
import type { Message } from '../types/Message'

const props = defineProps<{ message: Message }>()

const formatTime = (timestamp: number): string => {
  const date = new Date(timestamp)
  const hours = date.getHours().toString().padStart(2, '0')
  const minutes = date.getMinutes().toString().padStart(2, '0')
  const period = date.getHours() >= 12 ? 'PM' : 'AM'
  return `${hours}:${minutes} ${period}`
}

const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

const getAvatarColor = (name: string): string => {
  const colors = ['#42b883', '#e05c5c', '#d97706', '#7c3aed', '#0891b2', '#35495e']
  const index = name.charCodeAt(0) % colors.length
  return colors[index] ?? '#4f6ef7'
}
</script>

<template>
  <div class="message-item">
    <div
      class="avatar"
      :style="{ backgroundColor: getAvatarColor(props.message.user) }"
    >
      {{ getInitials(props.message.user) }}
    </div>
    <div>
      <div class="message-header">
        <strong class="username">{{ props.message.user }}</strong>
        <span class="timestamp">{{ formatTime(props.message.timestamp) }}</span>
      </div>
      <p class="message-text">{{ props.message.text }}</p>
    </div>
  </div>
</template>

<style scoped>
.message-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 12px;
}

.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 13px;
  flex-shrink: 0;
}

.message-header {
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.username {
  color: #1b3a28;
}

.timestamp {
  font-size: 0.75rem;
  color: #2d6a4f;
  opacity: 0.85;
}

.message-text {
  margin: 2px 0 0;
  color: #1b3a28;
}
</style>
