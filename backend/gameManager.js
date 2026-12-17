/* REGLER: 

Du kan bidde på en kategoripulje
Du kan ikke bidde over de bid coins du har
Du har 30 sekunder til at bidde
Højest bid vinder og må vælge en kategori og mister de angivet bid coins.
Hvis du svarer rigtigt får du 5 point og hvis du var den der valgte kategorien får du 2x så 10.

Handlinger:
Bid
Se spørgsmål
Svar på spørgsmål
Se stillinger
Start game

*/



export class GameManager{

    startGame = (playerId) => {
    if (!this.ownerId || playerId !== this.ownerId) {
        return { error: "Kun lobbyens ejer kan starte spillet." };
    }

    // Start den første budrunde.
    this.startRound();
    }

    finishBidding = () => {

    }

    chooseCategory = () => {

    }

    playerBid = (playerId, amount) => {

    }

    submitAnswer = () => {

    }

    newQuestion = () =>{

    }

    showScore = () =>{
        
    }

    updateGems = () => {

    }

    updateBidCoins = () => {

    }


}