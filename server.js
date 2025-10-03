const express = require('express');
const http = require('http');
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*", 
    methods: ["GET", "POST"]
  }
});

const PORT = process.env.PORT || 3001;

app.get('/', (req, res) => {
  res.send('<h1>AURA Chat Server is running</h1>');
});

// --- Real-time Chat Logic ---
io.on('connection', (socket) => {
  console.log(`A user has connected: ${socket.id}`);

  // Event for a user to join a specific chat room
  socket.on('joinRoom', (room) => {
    socket.join(room);
    console.log(`User ${socket.id} joined room: ${room}`);
  });

  // Event for handling a new message
  socket.on('sendMessage', (data) => {
    // data should be an object like { room: 'some-room', message: 'Hello!' }
    console.log(`Message received in room ${data.room}: ${data.message}`);
    // Broadcast the message to everyone in that specific room
    io.to(data.room).emit('newMessage', data.message);
  });

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

server.listen(PORT, () => {
  console.log(`Server listening on port *:${PORT}`);
});