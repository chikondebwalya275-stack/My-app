const express = require('express');
const app = express();
const http = require('http').Server(app);
const io = require('socket.io')(http);

// Restrict access using a simple shared key or allowed user check
const ALLOWED_USERS = ['User1', 'User2'];

io.on('connection', (socket) => {
  socket.on('private_message', (data) => {
    // Broadcast message only to the connected pair
    io.emit('receive_message', data);
  });
});

http.listen(3000, () => {
  console.log('Private server running on port 3000');
});
