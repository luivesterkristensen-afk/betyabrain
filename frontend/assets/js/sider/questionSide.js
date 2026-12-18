export function questionSide(place, socket, pin, category, question, round) {
    const section = document.createElement("section");
    const heading = document.createElement("h1");
    heading.textContent = category.name;
    const questionText = document.createElement("h2");
    questionText.textContent = question.text;
    const status = document.createElement("p");
    status.setAttribute("role", "status");

    const buttons = question.choices.map((choice, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = choice;
        button.addEventListener("click", () => {
            for (const option of buttons) option.disabled = true;

            socket.emit("submitAnswer", { pin, round, choice: index }, (result) => {
                if (result.error) {
                    status.textContent = result.error;
                    return;
                }

                const feedback = result.correct ? "Rigtigt!" : "Forkert.";
                status.textContent = `${feedback} +${result.points} point. I alt: ${result.score} point.`;
            });
        });
        return button;
    });

    section.append(heading, questionText, ...buttons, status);
    place.replaceChildren(section);
}

export function showFinalScores(place, scores) {
    const heading = document.createElement("h1");
    heading.textContent = "Slutstilling";
    const list = document.createElement("ol");

    for (const { username, score } of scores) {
        const player = document.createElement("li");
        player.textContent = `${username} · ${score} point`;
        list.appendChild(player);
    }

    place.replaceChildren(heading, list);
}
