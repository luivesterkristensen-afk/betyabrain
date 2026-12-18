export function chooseCategorySite(place, socket, pin, { winner, winnerId, highestBid, categories }) {
    const section = document.createElement("section");
    const heading = document.createElement("h1");
    heading.textContent = "Vælg en kategori";
    section.appendChild(heading);

    const status = document.createElement("p");
    status.setAttribute("role", "status");
    status.textContent = socket.id === winnerId
        ? `Du vandt budrunden med ${highestBid} bid coins.`
        : `${winner} vandt med ${highestBid} bid coins og vælger en kategori.`;
    section.appendChild(status);

    if (socket.id === winnerId) {
        for (const category of categories) {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = category.name;
            button.addEventListener("click", () => {
                socket.emit("chooseCategory", { pin, categoryId: category.id }, (result) => {
                    if (result.error) status.textContent = result.error;
                });
            });
            section.appendChild(button);
        }
    }

    place.replaceChildren(section);
}

export function showChosenCategory(place, category) {
    const heading = document.createElement("h1");
    heading.textContent = `Kategori: ${category.name}`;
    place.replaceChildren(heading);
}
