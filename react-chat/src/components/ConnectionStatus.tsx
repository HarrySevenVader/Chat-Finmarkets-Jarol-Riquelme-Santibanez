import { useChat } from "../stores/ChatStore"
import styles from "./ConnectionStatus.module.css"

export default function ConnectionStatus() {
  const { isConnected } = useChat()

  const statusClass = isConnected ? styles.connected : styles.disconnected

  return (
    <div className={`${styles.status} ${statusClass}`}>
      <span className={styles.dot} />
      {isConnected ? "Conectado" : "Desconectado"}
    </div>
  )
}