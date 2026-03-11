import { useState } from "react"
import { useChat } from "../context/ChatContext"
import styles from "./MessageInput.module.css"

export default function MessageInput() {
  const [text, setText] = useState("")
  const { sendMessage, user, setUser } = useChat()

  const handleSend = () => {
    if (!text.trim()) return

    sendMessage(text)
    setText("")
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSend()
    }
  }

  return (
    <div className={styles.inputRow}>
      <input
        value={user}
        onChange={(e) => setUser(e.target.value)}
        placeholder="Tu nombre"
        className={styles.nameInput}
      />
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyPress}
        placeholder="Escribe un mensaje..."
        className={styles.messageInput}
      />
      <button onClick={handleSend}>Enviar</button>
    </div>
  )
}