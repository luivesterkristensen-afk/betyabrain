import { lobbySide } from "./sider/lobby.js";

export function forside(place, socket){
import { createSide } from "./createLobby.js"
import { joinSide } from "./joinLobby.js"
export function forside(place){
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

    place.appendChild(overskrift)
    div.appendChild(text)
    div.appendChild(createKnap)
    div.appendChild(joinKnap)
    place.appendChild(div)

createKnap.addEventListener("click", () => {
    console.log("nigger");
    // createSide()
 });
 
 
 joinKnap.addEventListener("click", () => {
    console.log("niggers");
    // joinSide()
 });



}