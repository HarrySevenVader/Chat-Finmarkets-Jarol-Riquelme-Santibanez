import type { Message } from "../types/Message"
import styles from "./MessageItem.module.css"

const AVATAR_COLORS = ["#e8832a", "#6b7db3", "#e05c5c", "#38a169", "#9b59b6", "#0891b2", "#d97706", "#7c3aed"]

const formatTime = (timestamp: number): string => {
  const date = new Date(timestamp)
  const hours = date.getHours().toString().padStart(2, "0")
  const minutes = date.getMinutes().toString().padStart(2, "0")
  const period = date.getHours() >= 12 ? "PM" : "AM"
  return `${hours}:${minutes} ${period}`
}

const getInitials = (name: string): string =>
  name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)

const getAvatarColor = (name: string): string =>
  AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length] ?? "#4f6ef7"

interface Props {
  message: Message
}

export default function MessageItem({ message }: Props) {
  return (
    <div className={styles.messageItem}>
      <div
        className={styles.avatar}
        style={{ backgroundColor: getAvatarColor(message.user) }}
      >
        {getInitials(message.user)}
      </div>
      <div>
        <div className={styles.messageHeader}>
          <strong className={styles.username}>{message.user}</strong>
          <span className={styles.timestamp}>{formatTime(message.timestamp)}</span>
        </div>
        <p className={styles.messageText}>{message.text}</p>
      </div>
    </div>
  )
}
