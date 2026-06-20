const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const videoCards = document.querySelectorAll(".video-card");

function searchVideos() {
    const keyword = searchInput.value.toLowerCase();

    videoCards.forEach(card => {
        const title = card.dataset.title.toLowerCase();

        if (title.includes(keyword)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

searchBtn.addEventListener("click", searchVideos);

searchInput.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
        searchVideos();
    }
});