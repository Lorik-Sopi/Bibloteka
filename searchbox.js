// SEARCH BOX (Books page)

var searchInput = document.querySelector("#book-search");
var bookCards = document.querySelectorAll(".book-card");
var noResults = document.querySelector("#no-results");

searchInput.addEventListener("input", function () {
    var text = searchInput.value.toLowerCase().trim();
    var found = 0;

    bookCards.forEach(function (card) {
        // Search in the title, author and category of each book
        var cardText = card.textContent.toLowerCase();

        if (cardText.includes(text)) {
            card.style.display = "";
            found++;
        } else {
            card.style.display = "none";
        }
    });

    noResults.style.display = found === 0 ? "block" : "none"; // Show a message when no book matches
});
