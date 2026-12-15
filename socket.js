import { io } from "https://cdn.socket.io/4.8.4/socket.io.esm.min.js";

// Get the DOM elements
const chatForm = document.getElementById('chatForm')
const chatBox = document.getElementById('chatBox')
  
// Initialze socket connection to backend server
const socket = io("http://localhost:4000");

// Listen for new connections with the 'connect' parameter
socket.on('connect', () => {
    chatBox.innerHTML += `<p>New user connected</p> \n`

})

// Listen for new 'chat' messages and add them to the DOM
socket.on('chat', (arg) => {
    console.log("arg", arg)
    chatBox.innerHTML += `<p>${arg}</p> \n`
})

// Function to "emit", a new message to the socket connection
// Emit sends to all connected
function sendMessage(e){
    e.preventDefault()
    const value = e.target.message.value;
    socket.emit('chat', value)
}

// Bind submit event listener
chatForm.addEventListener('submit', sendMessage)