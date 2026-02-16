const movies = [
    { id: 1, title: "Interstellar", genre: "Sci-Fi", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=500&q=80" },
    { id: 2, title: "The Dark Knight", genre: "Action", img: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=500&q=80" },
    { id: 3, title: "Inception", genre: "Thriller", img: "https://images.unsplash.com/photo-1500462859194-885860aa827c?auto=format&fit=crop&w=500&q=80" },
    { id: 4, title: "Dune", genre: "Adventure", img: "https://images.unsplash.com/photo-1509281373149-e957c6296406?auto=format&fit=crop&w=500&q=80" }
];

const movieGrid = document.getElementById('movieGrid');
const modal = document.getElementById('bookingModal');
const closeBtn = document.querySelector('.close');


function renderMovies() {
    movieGrid.innerHTML = movies.map(movie => `
        <div class="movie-card" onclick="openBooking('${movie.title}')">
            <img src="${movie.img}" alt="${movie.title}">
            <div class="movie-info">
                <h4>${movie.title}</h4>
                <p style="color: #aaa; font-size: 0.9rem;">${movie.genre}</p>
            </div>
        </div>
    `).join('');
}

function openBooking(title) {
    document.getElementById('modalTitle').innerText = `Book: ${title}`;
    modal.style.display = "block";
}

closeBtn.onclick = () => modal.style.display = "none";

window.onclick = (event) => {
    if (event.target == modal) modal.style.display = "none";
}

function confirmBooking() {
    alert("Tickets Booked Successfully! Check your email.");
    modal.style.display = "none";
}

renderMovies();