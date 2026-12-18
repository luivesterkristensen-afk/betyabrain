import { forside } from "./forside.js";
import { betSide } from "./sider/betingSide.js";
import { showChosenCategory } from "./sider/chooseCategorySide.js";
import { lobbySide } from "./sider/lobby.js";
import { io } from "/socket.io/socket.io.esm.min.js";
const socket = io()

const app = document.querySelector("#app");
let activePin;
forside(app, socket);

socket.on("lobbyUpdated", (lobby) => {
    activePin = lobby.pin;
    lobbySide(app, lobby, socket);
});

socket.on("gameStarted", (pin, players, categories) => {
    if (pin !== activePin) return;
    betSide(app, socket, pin, players, categories);
});

socket.on("categoryChosen", (pin, category) => {
    if (pin !== activePin) return;
    showChosenCategory(app, category);
});





