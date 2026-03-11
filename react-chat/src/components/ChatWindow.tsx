import MessageList from "./MessageList"
import MessageInput from "./MessageInput"
import styles from "./ChatWindow.module.css"

export default function ChatWindow() {
  return (
    <div className={styles.chatWindow}>
      <MessageList />
      <MessageInput />
    </div>
  )
}
