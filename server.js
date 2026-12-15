import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";

// Create Express server
const app = express();
const httpServer = createServer(app);

// Set up new socket IO server
const io = new Server(httpServer, {   
  cors: {
    origin: "http://127.0.0.1:5500"
  } });

// Listen for new connections and pass the socket to a function
// that listens for "chat" requests. When the socket recieves a "chat" request from the frontend,
// the server (io), emits back the message to all connected clients
io.on("connection", (socket) => {

  // On receiving chat request
    socket.on('chat', (arg) => {
      console.log("New message received", arg);
      io.emit("chat", arg)
    })
});



httpServer.listen(4000);