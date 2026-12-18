import { createServer } from "node:http";
import { fileURLToPath } from "node:url";
import { GameManager } from "./gameManager.js";
import express from "express";
import { Server } from "socket.io";

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { addTrailingSlash: false });
const frontendPath = fileURLToPath(new URL("../frontend/", import.meta.url));

const lobbies = new Map();
const games = new Map();
const biddingTimers = new Map();

function finishBidding(pin, game) {
    clearTimeout(biddingTimers.get(pin));
    biddingTimers.delete(pin);

    const result = game.finishBidding();
    io.to(pin).emit("biddingUpdated", pin, game.getBiddingPlayers());
    io.to(pin).emit("biddingFinished", result, pin);

    if (result.question) {
        io.to(pin).emit("categoryChosen", pin, result.category, result.question, game.round);
    }
}

function openBidding(pin, game, roundInfo) {
    io.to(pin).emit("biddingStarted", pin, game.getBiddingPlayers(), roundInfo);
    biddingTimers.set(pin, setTimeout(
        () => finishBidding(pin, game),
        Math.max(0, roundInfo.endsAt - Date.now())
    ));
}

io.on("connection", (socket) => {
    socket.on("createLobby", (username) => {
        if (typeof username !== "string" || username.trim() === "") return;

        let pin;
        do {
            pin = String(Math.floor(100000 + Math.random() * 900000));
        } while (lobbies.has(pin));

        const players = [username.trim()];
        lobbies.set(pin, players);
        const game = new GameManager(socket.id);
        game.addPlayer(socket.id, username.trim());
        games.set(pin, game);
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

        const game = games.get(data.pin);
        if (game.biddingEndsAt) {
            reply({ error: "Spillet er allerede startet." });
            return;
        }

        if (socket.rooms.has(data.pin)) {
            reply({});
            return;
        }

        game.addPlayer(socket.id, data.username.trim());
        players.push(data.username.trim());
        socket.join(data.pin);
        reply({});
        io.to(data.pin).emit("lobbyUpdated", { pin: data.pin, players });
    });

    socket.on("startGame", (pin, reply) => {
        if (typeof reply !== "function") return;

        const game = games.get(pin);
        if (!game) {
            reply({ error: "Lobbyen findes ikke." });
            return;
        }

        // Tjek, om den spiller, der trykkede, ejer lobbyen.
        const result = game.startGame(socket.id);
        if (result?.error) {
            reply(result);
            return;
        }

        reply({});
        openBidding(pin, game, result);
    });

    socket.on("playerBid", (data, reply) => {
        if (typeof reply !== "function") return;

        const pin = data?.pin;
        const game = games.get(pin);
        if (!game || !socket.rooms.has(pin) || data.round !== game.round) {
            reply({ error: "Budrunden er ikke aktiv." });
            return;
        }

        const result = game.playerBid(socket.id, data.amount);
        reply(result);
        if (!result.error) {
            io.to(pin).emit("biddingUpdated", pin, game.getBiddingPlayers());
            if (game.everyoneElseIgnored()) finishBidding(pin, game);
        }
    });

    socket.on("ignoreBidding", (data, reply) => {
        if (typeof reply !== "function") return;

        const pin = data?.pin;
        const game = games.get(pin);
        if (!game || !socket.rooms.has(pin) || data.round !== game.round) {
            reply({ error: "Budrunden er ikke aktiv." });
            return;
        }

        const result = game.ignoreBidding(socket.id);
        reply(result);
        if (!result.error) {
            io.to(pin).emit("biddingUpdated", pin, game.getBiddingPlayers());
            if (game.everyoneElseIgnored()) finishBidding(pin, game);
        }
    });

    socket.on("chooseCategory", (data, reply) => {
        if (typeof reply !== "function") return;

        const pin = data?.pin;
        const game = games.get(pin);
        if (!game || !socket.rooms.has(pin) || data.round !== game.round) {
            reply({ error: "Kategorivalget er ikke aktivt." });
            return;
        }

        const result = game.chooseCategory(socket.id, data.categoryId);
        if (result.error) {
            reply(result);
            return;
        }

        reply({});
        io.to(pin).emit("categoryChosen", pin, result.category, result.question, game.round);
    });

    socket.on("submitAnswer", (data, reply) => {
        if (typeof reply !== "function") return;

        const pin = data?.pin;
        const game = games.get(pin);
        if (!game || !socket.rooms.has(pin) || data.round !== game.round) {
            reply({ error: "Spørgsmålet er ikke aktivt." });
            return;
        }

        const result = game.submitAnswer(socket.id, data.choice);
        reply(result);
        if (result.roundComplete) {
            setTimeout(() => {
                const leaderboard = game.getLeaderboard();
                io.to(pin).emit("leaderboardUpdated", pin, leaderboard);

                if (leaderboard.round < leaderboard.totalRounds) {
                    setTimeout(() => openBidding(pin, game, game.startRound()), 5000);
                }
            }, 2000);
        }
    });
});


app.use(express.static(frontendPath));

const port = process.env.PORT ?? 4000;
httpServer.listen(port, () => {
    console.log(`Bet Ya Brain: http://localhost:${httpServer.address().port}`);
});
