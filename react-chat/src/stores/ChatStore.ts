import { create } from "zustand"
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

interface ChatState {
  messages: Message[]
  isConnected: boolean
  connectionError: string | null
  users: number
  user: string
  setUser: (name: string) => void
  sendMessage: (text: string) => void
  connect: () => void
  disconnect: () => void
}

export const useChatStore = create<ChatState>((set, get) => ({
  messages: loadMessages(),
  isConnected: false,
  connectionError: null,
  users: 0,
  user: loadUser(),

  setUser: (name: string) => {
    localStorage.setItem(STORAGE_USER_KEY, name)
    set({ user: name })
  },

  sendMessage: (text: string) => {
    const message: Message = {
      id: Date.now().toString(),
      user: get().user,
      text,
      timestamp: Date.now()
    }
    socket.emit("message", message)
  },

  connect: () => {
    socket.on("connect", () => {
      set({ isConnected: true, connectionError: null })
    })

    socket.on("disconnect", () => {
      set({ isConnected: false })
    })

    socket.on("connect_error", (err: Error) => {
      set({ connectionError: err.message })
    })

    socket.on("message", (msg: Message) => {
      set((state) => {
        const messages = [...state.messages, msg]
        localStorage.setItem(STORAGE_MESSAGES_KEY, JSON.stringify(messages))
        return { messages }
      })
    })

    socket.on("users", (count: number) => {
      set({ users: count })
    })

    socket.connect()
  },

  disconnect: () => {
    socket.off("connect")
    socket.off("disconnect")
    socket.off("connect_error")
    socket.off("message")
    socket.off("users")
    socket.disconnect()
  }
}))

export const useChat = useChatStore
