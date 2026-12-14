// Toggle "visible" on a card when most of it is on screen
const observer = new IntersectionObserver(entries => {
    for (let entry of entries) {
        entry.target.classList.toggle("visible", entry.isIntersecting);
    }
}, { threshold: 0.6 });

// Load the JSON file
fetch("data/monuments.json")
    .then(response => response.text())
    .then(jsonText => {
        // Convert the text into a JavaScript array
        const monuments = JSON.parse(jsonText);
        let html = "";

        // Build one card per monument
        for (let monument of monuments) {
            // Only show an image if the monument has an "image" path
            let image = "";
            if (monument.image) {
                image = `<img src="${monument.image}" alt="${monument.name}">`;
            }

            html += `
                <div class="card">
                    ${image}
                    <h2>${monument.name}</h2>
                    <p>${monument.type}</p>
                </div>
            `;
        }

        // Put the cards in the page, then watch them for scrolling
        document.getElementById("catalog").innerHTML = html;
        document.querySelectorAll(".card").forEach(card => observer.observe(card));
    });
