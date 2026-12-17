import { createServer } from "node:http";
import { fileURLToPath } from "node:url";
import express from "express";
import { Server } from "socket.io";

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);
const frontendPath = fileURLToPath(new URL("../frontend/", import.meta.url));

const lobbies = new Map();

io.on("connection", (socket) => {
    socket.on("createLobby", (username) => {
        if (typeof username !== "string" || username.trim() === "") return;

        let pin;
        do {
            pin = String(Math.floor(100000 + Math.random() * 900000));
        } while (lobbies.has(pin));

        const players = [username.trim()];
        lobbies.set(pin, players);
        socket.join(pin);
        io.to(pin).emit("lobbyUpdated", { pin, players });
    });

    socket.on("joinLobby", (data, reply) => {
        if (typeof reply !== "function") return;

        const players = lobbies.get(data?.pin);
        if (!players) {
            reply({ error: "Der findes ingen lobby med den PIN." });
            return;
        }

        if (typeof data.username !== "string" || !data.username.trim()) {
            reply({ error: "Skriv dit brugernavn." });
            return;
        }

        players.push(data.username.trim());
        socket.join(data.pin);
        reply({});
        io.to(data.pin).emit("lobbyUpdated", { pin: data.pin, players });
    });
});


app.use(express.static(frontendPath));

const port = process.env.PORT ?? 4000;
httpServer.listen(port, () => {
    console.log(`Bet Ya Brain: http://localhost:${httpServer.address().port}`);
});
