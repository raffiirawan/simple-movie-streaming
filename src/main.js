const movieList = document.getElementById("movie-list");

// Fungsi untuk mengambil data film dari endpoint tertentu
async function fetchMovies(endpoint) {
  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${endpoint}?api_key=${API_KEY}`
    );
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("Error fetching movies:", error);
    return [];
  }
}

// Fungsi untuk menampilkan film ke elemen yg spesifik
function displayMovies(movies, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  movies.forEach((movie) => {
    const movieCard = document.createElement("div");
    movieCard.className =
      "bg-gray-800 rounded-lg shadow-lg overflow-hidden flex-shrink-0 w-48 transform transition-transform hover:scale-105";

    movieCard.innerHTML = `
      <img src="https://image.tmdb.org/t/p/w500/${movie.poster_path}" alt="${movie.title}" class="w-full h-auto object-cover">
      <div class="p-2">
        <h3 class="text-sm font-bold truncate">${movie.title}</h3>
        <p class="text-gray-400 text-xs mt-1">${movie.release_date}</p>
      </div>
    `;

    container.appendChild(movieCard);
  });
}

async function init() {
  const popularMovies = await fetchMovies("popular");
  displayMovies(popularMovies, "popular-movies");

  const upcomingMovies = await fetchMovies("upcoming");
  displayMovies(upcomingMovies, "upcoming-movies");
}

init();
