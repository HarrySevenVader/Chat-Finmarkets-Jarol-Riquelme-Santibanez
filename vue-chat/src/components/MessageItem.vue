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
  gap: 0.65rem;
  padding: 0.6rem 0.75rem;
  margin-bottom: 0.25rem;
  border-radius: var(--radius-md);
  transition: background-color 0.15s ease;
}

.message-item:hover {
  background: var(--color-surface-light);
}

.avatar {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 0.8rem;
  flex-shrink: 0;
  letter-spacing: 0.03em;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.message-header {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
}

.username {
  color: var(--color-accent);
  font-size: 0.875rem;
  font-weight: 600;
}

.timestamp {
  font-size: 0.7rem;
  color: var(--color-text-muted);
  opacity: 0.7;
}

.message-text {
  margin: 0.15rem 0 0;
  color: var(--color-text);
  font-size: 0.925rem;
  line-height: 1.45;
  word-break: break-word;
}
</style>
