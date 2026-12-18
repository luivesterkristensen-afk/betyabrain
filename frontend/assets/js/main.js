import { forside } from "./forside.js";
import { betSide } from "./sider/betingSide.js";
import { questionSide, showFinalScores } from "./sider/questionSide.js";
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

socket.on("biddingStarted", (pin, players, roundInfo) => {
    if (pin !== activePin) return;
    betSide(app, socket, pin, players, roundInfo);
});

socket.on("categoryChosen", (pin, category, question, round) => {
    if (pin !== activePin) return;
    questionSide(app, socket, pin, category, question, round);
});

socket.on("gameFinished", (pin, scores) => {
    if (pin !== activePin) return;
    showFinalScores(app, scores);
});





