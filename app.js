const movies = [
    {
        title: "Action Blast",
        category: "action",
        thumbnail: "https://via.placeholder.com/300x450?text=Action",
        video: "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        title: "Drama Nights",
        category: "drama",
        thumbnail: "https://via.placeholder.com/300x450?text=Drama",
        video: "https://www.w3schools.com/html/movie.mp4"
    },
    {
        title: "Future World",
        category: "sci-fi",
        thumbnail: "https://via.placeholder.com/300x450?text=Sci-Fi",
        video: "https://www.w3schools.com/html/mov_bbb.mp4"
    }
];

const grid = document.getElementById("movieGrid");
const filter = document.getElementById("categoryFilter");
const modal = document.getElementById("videoModal");
const player = document.getElementById("videoPlayer");
const closeModal = document.getElementById("closeModal");

function renderMovies(category = "all") {
    grid.innerHTML = "";

    const filteredMovies = category === "all"
        ? movies
        : movies.filter(movie => movie.category === category);

    filteredMovies.forEach(movie => {
        const card = document.createElement("div");
        card.className = "movie-card";

        card.innerHTML = `
      <img src="${movie.thumbnail}" alt="${movie.title}">
      <h3>${movie.title}</h3>
    `;

        card.addEventListener("click", () => {
            player.src = movie.video;
            modal.style.display = "flex";
        });

        grid.appendChild(card);
    });
}

filter.addEventListener("change", (e) => {
    renderMovies(e.target.value);
});

closeModal.addEventListener("click", () => {
    modal.style.display = "none";
    player.pause();
    player.src = "";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
        player.pause();
        player.src = "";
    }
});

renderMovies();