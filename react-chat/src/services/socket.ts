import { io, Socket } from "socket.io-client"

const SOCKET_URL: string = "http://localhost:3001"

export const socket: Socket = io(SOCKET_URL, {
  autoConnect: false,
  reconnection: true,
  reconnectionAttempts: 5,
  reconnectionDelay: 1000
})