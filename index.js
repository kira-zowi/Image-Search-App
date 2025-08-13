const accessKey = "8ojoIADK7Ip4wwCAYbL1RidmGVkNmPjL4lVuJudoCQc";

const formEl = document.querySelector("form");
const inputEl = document.getElementById("search-input");
const searchResults = document.querySelector(".search-results");
const showMore = document.getElementById("show-more-button");

let inputData = "";
let page = 1;

// Function to search images from Unsplash API
async function searchImages() {
    inputData = inputEl.value.trim();
    if (!inputData) return;

    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${inputData}&client_id=${accessKey}`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        const results = data.results;

        if (page === 1) {
            searchResults.innerHTML = ""; // Clear previous results
        }

        results.forEach(result => {
            // Create Bootstrap column wrapper
            const col = document.createElement("div");
            col.classList.add("col-12", "col-sm-6", "col-lg-3", "search-result");

            // Create Bootstrap card
            const card = document.createElement("div");
            card.classList.add("card", "shadow-sm", "h-100");

            const image = document.createElement("img");
            image.src = result.urls.small;
            image.alt = result.alt_description || "Image";
            image.classList.add("card-img-top");

            const cardBody = document.createElement("div");
            cardBody.classList.add("card-body");

            const imageLink = document.createElement("a");
            imageLink.href = result.links.html;
            imageLink.target = "_blank";
            imageLink.textContent = result.alt_description || "View Image";
            imageLink.classList.add("card-link");

            // Append elements
            cardBody.appendChild(imageLink);
            card.appendChild(image);
            card.appendChild(cardBody);
            col.appendChild(card);
            searchResults.appendChild(col);
        });

        page++;
        if (page > 1) showMore.classList.remove("d-none");

    } catch (error) {
        console.error("Error fetching images:", error);
    }
}

// Event listeners
formEl.addEventListener("submit", event => {
    event.preventDefault();
    page = 1;
    searchImages();
});

showMore.addEventListener("click", () => {
    searchImages();
});
