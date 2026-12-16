import { forside } from "./forside.js"

export function createSide(place){
    place.innerHTML=""
    const div = document.createElement("div")
    const tilbageKnap = document.createElement("img")
    const overskrift = document.createElement("h1")
    const createKnap = document.createElement("button")
    const text = document.createElement("lable")
    const usernamelable = document.createElement("input")

    overskrift.innerText="Bet Ya Brain"
    createKnap.innerText="Create"
    text.innerText="Username"
    tilbageKnap.src="./assets/img/exitImg.svg"

    place.appendChild(overskrift)
    place.appendChild(tilbageKnap)
    div.appendChild(createKnap)
    div.appendChild(text)
    div.appendChild(usernamelable)
    place.appendChild(div)

    tilbageKnap.addEventListener("click", () => {
        forside(place)
     });
}   