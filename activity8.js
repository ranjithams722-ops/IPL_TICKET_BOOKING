// ACTIVITY 8 - RESPONSIVE IPL WEBSITE

// 1. Hamburger menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });
}

// 2. Team filter
const teamFilter = document.getElementById("teamFilter");
const matchCards = document.querySelectorAll(".match-card");

if (teamFilter) {
    teamFilter.addEventListener("change", function () {
        const selectedTeam = teamFilter.value;

        matchCards.forEach(function (card) {
            const teams = card.dataset.teams.split(" ");

            if (
                selectedTeam === "all" ||
                teams.includes(selectedTeam)
            ) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }
        });
    });
}

// 3. Grid view
const gridView = document.getElementById("gridView");
const listView = document.getElementById("listView");
const matchContainer = document.getElementById("matchContainer");

if (gridView && matchContainer) {
    gridView.addEventListener("click", function () {
        matchContainer.classList.remove("list-view");
    });
}

// 4. List view
if (listView && matchContainer) {
    listView.addEventListener("click", function () {
        matchContainer.classList.add("list-view");
    });
}