export function betSide(place, socket, pin, players){

    place.innerHTML=""

    const overskrift = document.createElement("h1")

    place.appendChild(overskrift)

    overskrift.innerText="Bet Ya Brain"




    const urDiv = document.createElement("div")
    const img = document.createElement("img")
    const tid = document.createElement("h2")

    urDiv.appendChild(img)
    urDiv.appendChild(tid)
    place.appendChild(urDiv)
    
    let time =60
   let Interval = setInterval(() =>{
        time=time-1
        tid.innerText=time
        if(time===0){
            clearInterval(Interval)
            

        }

    },1000)
    setTimeout(() => {
       


    },60000)
    img.src="./assets/img/urIcon.svg"
    

    
    
    const genreDiv = document.createElement("div")
    const genre1 = document.createElement("button")
    const genre2 = document.createElement("button")
    const genre3 = document.createElement("button") 
    
    
    place.appendChild(genreDiv)
    genreDiv.appendChild(genre1)
    genreDiv.appendChild(genre2)
    genreDiv.appendChild(genre3)

    genre1.innerText="Genre"
    genre2.innerText="Genre"
    genre3.innerText="Genre"
    
    
    const playerList = document.createElement("ul");
    playerList.className = "bidding-players";
    playerList.setAttribute("aria-label", "Spillere og bud");
    place.appendChild(playerList);

    const showPlayers = (players) => {
        const cards = players.map(({ username, bidCoins, bid }) => {
            const card = document.createElement("li");

            if (bid !== null) {
                const bidLabel = document.createElement("span");
                bidLabel.className = "bidding-players__bid";
                bidLabel.textContent = `Bud: ${bid}`;
                card.appendChild(bidLabel);
            }

            const player = document.createElement("span");
            player.className = "bidding-players__player";
            player.textContent = `${username} · ${bidCoins} coins`;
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
    ignorKnap.innerText="Ignor"

    const status = document.createElement("p");
    status.setAttribute("role", "status");
    betDiv.appendChild(status);

    betInput.inputMode = "numeric";
    betknap.addEventListener("click", () => {
        const amount = Number(betInput.value);

        socket.emit("playerBid", { pin, amount }, (svar) => {
            if (betknap.disabled) return;
            status.textContent = svar.error ?? `Dit bud på ${amount} bid coins er lagt.`;
        });
    });

    socket.once("biddingFinished", ({ winner, highestBid }) => {
        socket.off("biddingUpdated", updatePlayers);
        betInput.disabled = true;
        betknap.disabled = true;
        status.textContent = winner
            ? `${winner} vandt med et bud på ${highestBid} bid coins.`
            : "Ingen lagde et bud.";
    });

}
