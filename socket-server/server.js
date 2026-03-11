const { Server } = require("socket.io")

const io = new Server(3001, {
  cors: { origin: "*" }
})

let usuariosConectados = 0

console.log("Servidor de Socket iniciado en http://localhost:3001")

io.on("connection", (socket) => {

  usuariosConectados++
  console.log("Usuario conectado:", socket.id)
  console.log("Usuarios conectados:", usuariosConectados)
  io.emit("users", usuariosConectados)

  socket.on("message", (msg) => {
    console.log("Mensaje recibido:", msg)

    io.emit("message", msg)
  })

  socket.on("disconnect", () => {
    usuariosConectados--
    console.log("Usuario desconectado:", socket.id)
    console.log("Usuarios conectados:", usuariosConectados)
    io.emit("users", usuariosConectados)
  })

})