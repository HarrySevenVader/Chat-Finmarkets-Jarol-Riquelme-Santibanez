import { useEffect } from "react"
import './App.css'
import { useChat } from "./context/ChatContext"
import ConnectionStatus from "./components/ConnectionStatus"
import ChatWindow from "./components/ChatWindow"

function App() {
  const { users, connect, disconnect } = useChat()

  useEffect(() => {
    connect()
    return () => disconnect()
  }, [])

  return (
    <>
      <h1>Chat en tiempo real</h1>
      <ConnectionStatus />
      <p>Usuarios conectados: {users}</p>
      <ChatWindow />
    </>
  )
}

export default App