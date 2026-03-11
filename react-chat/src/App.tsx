import { useEffect } from "react"
import './App.css'
import { useChat } from "./stores/ChatStore"
import ConnectionStatus from "./components/ConnectionStatus"
import ChatWindow from "./components/ChatWindow"

function App() {
  const { users, connect, disconnect } = useChat()

  useEffect(() => {
    connect()
    return () => disconnect()
  }, [])

  return (
    <div className="app">
      <header className="header">
        <div className="headerTop">
          <h1>Chat en tiempo real</h1>
          <div className="headerBadges">
            <ConnectionStatus />
            <div className="userBadge">
              <span className="userBadgeIcon">👥</span>
              {users} conectado{users !== 1 ? "s" : ""}
            </div>
          </div>
        </div>
        <div className="headerDivider" />
      </header>
      <ChatWindow />
    </div>
  )
}

export default App