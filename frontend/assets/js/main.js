import { forside } from "./forside.js";
import { betSide } from "./sider/betingSide.js";
import { questionSide } from "./sider/questionSide.js";
import { leaderboard } from "./sider/leaderboard.js";
import { lobbySide } from "./sider/lobby.js";
import { io } from "/socket.io/socket.io.esm.min.js";
const socket = io({ addTrailingSlash: false });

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

socket.on("leaderboardUpdated", (pin, standings) => {
    if (pin !== activePin) return;
    leaderboard(app, standings);
});





