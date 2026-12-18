import categories from "./category.json" with { type: "json" };
import questions from "./questions.json" with { type: "json" };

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
    this.biddingWinnerId = null;
    this.categoryPool = [];
    this.selectedCategory = null;
    this.currentQuestion = null;
    this.answeredPlayers = new Set();
}

addPlayer = (playerId, username) => {
    if (!this.players.has(playerId)) {
        this.players.set(playerId, { username, bidCoins: 20, score: 0 });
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

    const availableCategories = categories.slice(0, 25);
    while (this.categoryPool.length < 3 && availableCategories.length > 0) {
        const index = Math.floor(Math.random() * availableCategories.length);
        const [category] = availableCategories.splice(index, 1);
        this.categoryPool.push(category);
    }

    this.biddingOpen = true;
    this.biddingEndsAt = Date.now() + 60_000;
    return { endsAt: this.biddingEndsAt, categories: this.categoryPool };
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
    this.biddingWinnerId = winnerId;

    const player = this.players.get(winnerId);
    player.bidCoins -= highestBid;
    return { winner: player.username, winnerId, highestBid, categories: this.categoryPool };
};

chooseCategory = (playerId, categoryId) => {
    if (playerId !== this.biddingWinnerId) {
        return { error: "Kun vinderen af budrunden kan vælge kategori." };
    }

    if (this.selectedCategory) {
        return { error: "Der er allerede valgt en kategori." };
    }

    const category = this.categoryPool.find(({ id }) => id === categoryId);
    if (!category) {
        return { error: "Kategorien er ikke i rundens pulje." };
    }

    const categoryQuestions = questions[category.id];
    if (!categoryQuestions?.length) {
        return { error: "Der er ingen spørgsmål i kategorien." };
    }

    this.selectedCategory = category;
    this.currentQuestion = categoryQuestions[Math.floor(Math.random() * categoryQuestions.length)];
    const { text, choices } = this.currentQuestion;
    return { category, question: { text, choices } };
};

submitAnswer = (playerId, choice) => {
    const player = this.players.get(playerId);
    const question = this.currentQuestion;

    if (!player || !question || !Number.isInteger(choice) || choice < 0 || choice >= question.choices.length) {
        return { error: "Svaret kunne ikke registreres." };
    }

    if (this.answeredPlayers.has(playerId)) {
        return { error: "Du har allerede svaret." };
    }

    this.answeredPlayers.add(playerId);
    const correct = choice === question.answer;
    const multiplier = playerId === this.biddingWinnerId ? 2 : 1;
    const points = correct ? 5 * multiplier : 0;
    player.score += points;
    return { correct, points, score: player.score };
};


}
