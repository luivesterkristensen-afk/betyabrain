import { forside } from "./forside.js"

export function joinSide(place, socket){
        place.innerHTML=""
        const div = document.createElement("div")
        const tilbageKnap = document.createElement("img")
        const overskrift = document.createElement("h1")
        const usernamelabel = document.createElement("label")
        const pinLabel = document.createElement("label")
        const usernameInput = document.createElement("input")
        const pinInput = document.createElement("input")
        const joinknap = document.createElement("button")

    
        overskrift.innerText="Bet Ya Brain"
        joinknap.innerText="Join"
        usernamelabel.innerText="Username"
        pinLabel.innerText="PIN"
        tilbageKnap.src="./assets/img/exitImg.svg"

        place.appendChild(overskrift)
        place.appendChild(tilbageKnap)
        div.appendChild(usernamelabel)
        div.appendChild(usernameInput)
        div.appendChild(pinLabel)
        div.appendChild(pinInput)
        div.appendChild(joinknap)
        place.appendChild(div)


        joinknap.addEventListener("click", () => {
    const username = usernameInput.value.trim();
    const pin = pinInput.value.trim();

    if (!username || !pin) {
        alert("Udfyld både brugernavn og PIN.");
        return;
    }

    socket.emit("joinLobby", { username, pin }, (svar) => {
        if (svar.error) {
            alert(svar.error);
        }
    });
});
    
        tilbageKnap.addEventListener("click", () => {
            forside(place)
         });
}