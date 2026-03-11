import { useChat } from "../context/ChatContext"
import styles from "./ConnectionStatus.module.css"

export default function ConnectionStatus() {
  const { isConnected } = useChat()

  return (
    <div className={styles.status}>
      Estado del servidor:{" "}
      <span className={isConnected ? styles.connected : styles.disconnected}>
        {isConnected ? "Conectado" : "Desconectado"}
      </span>
    </div>
  )
}