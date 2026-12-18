export function lobbySide(place, { pin, players }, socket) {
    place.innerHTML = `
        <h1>Bet Ya Brain</h1>
        <h2></h2>
        <ul></ul>
        <button>Start</button>
    `;

    place.querySelector("h2").textContent = `PIN: ${pin}`;
    const playerList = place.querySelector("ul");

    for (const username of players) {
        const player = document.createElement("li");
        player.textContent = username;
        playerList.appendChild(player);
    }

    const startBtn = place.querySelector("button");

startBtn.addEventListener("click", () => {
    socket.emit("startGame", pin, (svar) => {
        if (svar.error) {
            alert(svar.error);
        }
    });
});
}