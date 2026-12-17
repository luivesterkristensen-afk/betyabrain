export function lobbySide(place, { pin, players }) {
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
}