// ==========================
// FILTER MENU
// ==========================

const filterButtons = document.querySelectorAll(".filter button");
const foodCards = document.querySelectorAll(".food-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const filter = button.getAttribute("data-filter");

        foodCards.forEach(card => {

            if (
                filter === "all" ||
                card.getAttribute("data-category") === filter
            ) {

                card.classList.remove("hide");

            } else {

                card.classList.add("hide");

            }

        });

    });

});

// ==========================
// SEARCH
// ==========================

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", () => {

    const value = searchInput.value.toLowerCase();

    foodCards.forEach(card => {

        const title = card.querySelector("h3").textContent.toLowerCase();

        if (title.includes(value)) {

            card.classList.remove("hide");

        } else {

            card.classList.add("hide");

        }

    });

});
// ==========================
// ORDER BUTTON
// ==========================

const orderButtons = document.querySelectorAll(".food-card button");

orderButtons.forEach(button => {

    button.addEventListener("click", () => {

        const oldText = button.innerHTML;

        button.innerHTML = "✓ Added";

        button.style.background = "#28a745";
        button.style.color = "#fff";

        setTimeout(() => {

            button.innerHTML = oldText;

            button.style.background = "#f7b500";
            button.style.color = "#111";

        }, 1500);

    });

});

// ==========================
// SCROLL TO TOP
// ==========================

window.addEventListener("load", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ==========================
// SIMPLE FADE
// ==========================

const cards = document.querySelectorAll(".food-card");

cards.forEach((card, index) => {

    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";

    setTimeout(() => {

        card.style.transition = ".6s";

        card.style.opacity = "1";
        card.style.transform = "translateY(0)";

    }, index * 100);

});