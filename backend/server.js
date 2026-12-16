import { createServer } from "node:http";
import { fileURLToPath } from "node:url";
import express from "express";
import { Server } from "socket.io";

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);
const frontendPath = fileURLToPath(new URL("../frontend/", import.meta.url));

const lobbyPins = new Set();

io.on("connection", (socket) => {
    socket.on("createLobby", (reply) => {
        let pin;
        do {
            pin = String(Math.floor(100000 + Math.random() * 900000));
        } while (lobbyPins.has(pin));

        lobbyPins.add(pin);
        socket.join(pin);
        reply(pin);
    });

    socket.on("joinLobby", (pin, reply) => {
        if (!lobbyPins.has(pin)) {
            reply(false);
            return;
        }

        socket.join(pin);
        reply(true);
    });
});

app.use(express.static(frontendPath));

const port = process.env.PORT ?? 4000;
httpServer.listen(port, () => {
    console.log(`Bet Ya Brain: http://localhost:${httpServer.address().port}`);
});
