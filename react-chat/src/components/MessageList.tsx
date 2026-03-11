import { useEffect, useRef } from "react"
import { useChat } from "../context/ChatContext"
import MessageItem from "./MessageItem"
import styles from "./MessageList.module.css"

export default function MessageList() {
  const { messages } = useChat()
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight
    }
  }, [messages])

  return (
    <div ref={containerRef} className={styles.container}>
      {messages.map((msg) => (
        <MessageItem key={msg.id} message={msg} />
      ))}
      {messages.length === 0 && (
        <p className={styles.empty}>No hay mensajes aún.</p>
      )}
    </div>
  )
}