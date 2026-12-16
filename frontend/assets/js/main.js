import { forside } from "./forside.js";
import { lobbySide } from "./sider/lobby.js";
import { io } from "/socket.io/socket.io.esm.min.js";
const socket = io()

const app = document.querySelector("#app");
forside(app, socket);



