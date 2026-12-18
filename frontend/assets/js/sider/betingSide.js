import { chooseCategorySite } from "./chooseCategorySide.js";

export function betSide(place, socket, pin, players, { categories, round, totalRounds }){

    place.innerHTML=""

    const overskrift = document.createElement("h1")

    place.appendChild(overskrift)

    overskrift.innerText="Bet Ya Brain"

    const roundLabel = document.createElement("p");
    roundLabel.textContent = `Runde ${round} af ${totalRounds}`;
    place.appendChild(roundLabel);




    const urDiv = document.createElement("div")
    const img = document.createElement("img")
    const tid = document.createElement("h2")

    urDiv.appendChild(img)
    urDiv.appendChild(tid)
    place.appendChild(urDiv)
    
    let time = 60;
    tid.textContent = time;
    const interval = setInterval(() => {
        time--;
        tid.textContent = time;
        if (time === 0) clearInterval(interval);
    }, 1000);
    img.src="./assets/img/urIcon.svg"
    

    
    
    const genreDiv = document.createElement("div");
    place.appendChild(genreDiv);
    for (const category of categories) {
        const button = document.createElement("button");
        button.textContent = category.name;
        button.disabled = true;
        genreDiv.appendChild(button);
    }
    
    
    const playerList = document.createElement("ul");
    playerList.className = "bidding-players";
    playerList.setAttribute("aria-label", "Spillere og bud");
    place.appendChild(playerList);

    const showPlayers = (players) => {
        const cards = players.map(({ username, bidCoins, bid, ignored }) => {
            const card = document.createElement("li");

            if (bid !== null) {
                const bidLabel = document.createElement("span");
                bidLabel.className = "bidding-players__bid";
                bidLabel.textContent = `Bud: ${bid}`;
                card.appendChild(bidLabel);
            }

            const player = document.createElement("span");
            player.className = "bidding-players__player";
            player.textContent = `${username} · ${bidCoins} coins${ignored ? " · Sprunget over" : ""}`;
            card.appendChild(player);
            return card;
        });

        playerList.replaceChildren(...cards);
    };

    const updatePlayers = (updatedPin, updatedPlayers) => {
        if (updatedPin === pin) showPlayers(updatedPlayers);
    };

    showPlayers(players);
    socket.on("biddingUpdated", updatePlayers);
    
    
    const betDiv = document.createElement("div")
    const betInput = document.createElement("input")
    const betknap = document.createElement("button")
    const ignorKnap = document.createElement("button")

    place.appendChild(betDiv)
    betDiv.appendChild(betInput)
    betDiv.appendChild(betknap)
    betDiv.appendChild(ignorKnap)

    betknap.innerText="Bet"
    ignorKnap.innerText="Ignorer"

    const status = document.createElement("p");
    status.setAttribute("role", "status");
    betDiv.appendChild(status);

    betInput.inputMode = "numeric";
    betknap.addEventListener("click", () => {
        const amount = Number(betInput.value);

        socket.emit("playerBid", { pin, round, amount }, (svar) => {
            if (betknap.disabled) return;
            status.textContent = svar.error ?? `Dit bud på ${amount} bid coins er lagt.`;
        });
    });

    ignorKnap.addEventListener("click", () => {
        socket.emit("ignoreBidding", { pin, round }, (result) => {
            if (result.error) {
                status.textContent = result.error;
                return;
            }

            betInput.disabled = true;
            betknap.disabled = true;
            ignorKnap.disabled = true;
            status.textContent = "Du sprang budrunden over.";
        });
    });

    const finishBidding = (result, finishedPin) => {
        if (finishedPin !== pin) return;

        socket.off("biddingFinished", finishBidding);
        socket.off("biddingUpdated", updatePlayers);
        clearInterval(interval);
        tid.textContent = "0";
        betInput.disabled = true;
        betknap.disabled = true;

        ignorKnap.disabled = true;
        if (result.winner) chooseCategorySite(place, socket, pin, result);
    };

    socket.on("biddingFinished", finishBidding);

}
