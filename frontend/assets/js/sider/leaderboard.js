export function leaderboard(place, { round, totalRounds, scores }) {
    const heading = document.createElement("h1");
    heading.textContent = round === totalRounds
        ? "Slutstilling"
        : `Stilling efter runde ${round} af ${totalRounds}`;
    const list = document.createElement("ol");

    for (const { username, score } of scores) {
        const player = document.createElement("li");
        player.textContent = `${username} · ${score} point`;
        list.appendChild(player);
    }

    place.replaceChildren(heading, list);
}
