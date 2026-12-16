export function lobbySide(place, lobbyPin){
    place.innerHTML = ""
    const lobby = document.createElement("section")
    lobby.innerHTML = `<h1>Bet Ya Brain</h1><h2></h2><div></div><button>Start</button>`
    const playerList = lobby.querySelector("div")
    const pin = lobby.querySelector("h2")
    pin.textContent = `PIN: ${lobbyPin}`;
    place.appendChild(lobby)
}