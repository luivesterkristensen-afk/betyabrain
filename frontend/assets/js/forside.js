import { lobbySide } from "./sider/lobby.js";

export function forside(place, socket){
    place.innerHTML=""
    const div = document.createElement("div")
    const overskrift = document.createElement("h1")
    const text = document.createElement("h2")
    const createKnap = document.createElement("button")
    const joinKnap = document.createElement("button")

    div.id="div"
    overskrift.id="navn"
    text.id="doText"
    createKnap.id="create"
    joinKnap.id="join"

    overskrift.innerText="Bet Ya Brain"
    text.innerText = "Create Or Join Lobby"
    createKnap.innerText = "Create"
    joinKnap.innerText = "Join"

    div.appendChild(overskrift)
    div.appendChild(text)
    div.appendChild(createKnap)
    div.appendChild(joinKnap)
    place.appendChild(div)

createKnap.addEventListener("click", () => {
    socket.emit("createLobby", (pin) => {
        lobbySide(place, pin);
    });
});
 
 
joinKnap.addEventListener("click", () => {
    const pin = prompt("Indtast lobbyens PIN")?.trim();
    if (!pin) return;

    socket.emit("joinLobby", pin, (joined) => {
        if (joined) {
            lobbySide(place, pin);
        } else {
            alert("Der findes ingen lobby med den PIN.");
        }
    });
});



}