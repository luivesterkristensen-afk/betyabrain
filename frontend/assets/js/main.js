import { forside } from "./forside.js";
import { betSide } from "./sider/betingSide.js";
import { lobbySide } from "./sider/lobby.js";
import { io } from "/socket.io/socket.io.esm.min.js";
const socket = io()

const app = document.querySelector("#app");
forside(app, socket);

socket.on("lobbyUpdated", (lobby) => {
    lobbySide(app, lobby, socket);
});

socket.on("gameStarted", (pin, players) => {
    betSide(app, socket, pin, players);
});






