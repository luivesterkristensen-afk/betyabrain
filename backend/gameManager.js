/* REGLER: 

Du kan bidde på en kategoripulje
Du kan ikke bidde over de bid coins du har
Du har 60 sekunder til at bidde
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

    constructor(ownerId) {
    this.ownerId = ownerId;
    this.players = new Map();
    this.bids = new Map();
    this.biddingOpen = false;
    this.biddingEndsAt = 0;
}

addPlayer = (playerId, username) => {
    if (!this.players.has(playerId)) {
        this.players.set(playerId, { username, bidCoins: 20 });
    }
};

getBiddingPlayers = () => {
    return Array.from(this.players, ([playerId, player]) => ({
        username: player.username,
        bidCoins: player.bidCoins,
        bid: this.bids.get(playerId) ?? null,
    }));
};

startGame = (playerId) => {
    if (playerId !== this.ownerId) {
        return { error: "Kun lobbyens ejer kan starte spillet." };
    }
    if (this.biddingEndsAt) {
        return { error: "Spillet er allerede startet." };
    }

    this.biddingOpen = true;
    this.biddingEndsAt = Date.now() + 60_000;
    return { endsAt: this.biddingEndsAt };
};

playerBid = (playerId, amount) => {
    const player = this.players.get(playerId);
    if (!player) return { error: "Du er ikke med i lobbyen." };

    if (!this.biddingOpen || Date.now() >= this.biddingEndsAt) {
        return { error: "Budrunden er lukket." };
    }
    if (!Number.isInteger(amount) || amount < 1 || amount > player.bidCoins) {
        return { error: `Skriv et helt tal fra 1 til ${player.bidCoins}.` };
    }
    if (amount <= (this.bids.get(playerId) ?? 0)) {
        return { error: "Dit nye bud skal være højere end dit forrige." };
    }

    // Sæt det nye bud sidst, så det tidligste bud vinder ved samme beløb.
    this.bids.delete(playerId);
    this.bids.set(playerId, amount);
    return {};
};

finishBidding = () => {
    if (!this.biddingOpen) return;
    this.biddingOpen = false;

    let winnerId = null;
    let highestBid = 0;

    for (const [playerId, amount] of this.bids) {
        if (amount > highestBid) {
            winnerId = playerId;
            highestBid = amount;
        }
    }

    if (winnerId === null) return { winner: null };

    const player = this.players.get(winnerId);
    player.bidCoins -= highestBid;
    return { winner: player.username, highestBid };
};


}
