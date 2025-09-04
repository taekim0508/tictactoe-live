const express = require("express");
const { createServer } = require("node:http");
const { Server } = require("socket.io");

const app = express();
// serve the files inside the frontend/ folder
app.use(express.static("frontend"));

// creates HTTP server
const server = createServer(app);

// creates WebSocket server
const io = new Server(server);

io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  socket.emit("message", "connected to client");

  socket.on("playerMove", (data) => {
    console.log(`Received move from ${socket.id}:`, data);

    socket.broadcast.emit("renderTurn", data);
  });

  socket.on("gameOver", (data) => {
    socket.broadcast.emit("endGame", data);
  });
});

server.listen(5501, () => {
  console.log("Server is running on http://localhost:5501");
});
