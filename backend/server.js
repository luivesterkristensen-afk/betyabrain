import { createServer } from "node:http";
import { fileURLToPath } from "node:url";
import express from "express";
import { Server } from "socket.io";

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);
const frontendPath = fileURLToPath(new URL("../frontend/", import.meta.url));

app.use(express.static(frontendPath));

io.on("connection", (socket) => {
    socket.on("chat", (message) => {
        if (typeof message === "string") {
            io.emit("chat", message);
        }
    });
});

const port = process.env.PORT ?? 4000;
httpServer.listen(port, () => {
    console.log(`Bet Ya Brain: http://localhost:${httpServer.address().port}`);
});
