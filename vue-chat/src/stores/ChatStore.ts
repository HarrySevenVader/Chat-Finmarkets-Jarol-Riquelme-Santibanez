import { defineStore } from "pinia"
import { ref, watch } from "vue"
import { socket } from "../services/socket"
import type { Message } from "../types/Message"

const STORAGE_MESSAGES_KEY = "chat_messages"
const STORAGE_USER_KEY = "chat_user"

const loadMessages = (): Message[] => {
  try {
    const stored = localStorage.getItem(STORAGE_MESSAGES_KEY)
    return stored ? (JSON.parse(stored) as Message[]) : []
  } catch {
    return []
  }
}

const loadUser = (): string => {
  return localStorage.getItem(STORAGE_USER_KEY) ?? "Anonimo"
}

export const useChatStore = defineStore("chat", () => {
  const messages = ref<Message[]>(loadMessages())
  const isConnected = ref(false)
  const connectionError = ref<string | null>(null)
  const users = ref(0)
  const user = ref<string>(loadUser())

  watch(messages, (val) => {
    localStorage.setItem(STORAGE_MESSAGES_KEY, JSON.stringify(val))
  }, { deep: true })

  watch(user, (val) => {
    localStorage.setItem(STORAGE_USER_KEY, val)
  })

  function connect() {
    socket.on("connect", () => {
      isConnected.value = true
      connectionError.value = null
    })

    socket.on("disconnect", () => {
      isConnected.value = false
    })

    socket.on("connect_error", (err: Error) => {
      connectionError.value = err.message
    })

    socket.on("message", (msg: Message) => {
      messages.value.push(msg)
    })

    socket.on("users", (count: number) => {
      users.value = count
    })

    socket.connect()
  }

  function disconnect() {
    socket.off("connect")
    socket.off("disconnect")
    socket.off("connect_error")
    socket.off("message")
    socket.off("users")
    socket.disconnect()
  }

  function sendMessage(text: string) {
    const message: Message = {
      id: Date.now().toString(),
      user: user.value,
      text,
      timestamp: Date.now()
    }
    socket.emit("message", message)
  }

  function setUser(name: string) {
    user.value = name
  }

  function clearMessages() {
    messages.value = []
    localStorage.removeItem(STORAGE_MESSAGES_KEY)
  }

  return { messages, isConnected, connectionError, users, user, connect, disconnect, sendMessage, setUser, clearMessages }
})
