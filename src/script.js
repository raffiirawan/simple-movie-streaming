// ----- Versi statis -----

// const movies = [
//   {
//     title: "Neon Genesis Evangelion",
//     poster: "/assets/posters/Evangelion-poster.jpg",
//     overview: "Anime robot kueren pokok e...",
//     release_date: "2010-07-16",
//   },
//   {
//     title: "Avengers Endgame",
//     poster: "/assets/posters/Avenger-poster.jpg",
//     overview: "Siapa yang gatau Avengers??...",
//     release_date: "1999-03-31",
//   },
// ];

// const movieList = document.getElementById("movie-list");

// function displayMovies(movies) {
//   movies.forEach((movie) => {
//     const movieCard = document.createElement("div");
//     movieCard.className = "bg-gray-800 rounded-lg shadow-lg";
//     movieCard.innerHTML = `
//             <img src="${movie.poster}" alt="${movie.title}" class="w-full h-auto object-cover rounded-t-lg>
//             <div class="p-4">
//                 <h2 class="text-xl font-bold mb-2">${movie.title}</h2>
//                 <p class="text-gray-400 text-sm">Rilis: ${movie.release_date}</p>
//                 <p class="mt-2 text-sm">${movie.overview}</p>
//             </div>
//         `;
//     movieList.appendChild(movieCard);
//   });
// }

// displayMovies(movies);

// ----- Versi statis -----

// // ----- Versi dinamis -----

// const movieList = document.getElementById("movie-list");

// // Fungsi untuk mengambil data film dari API
// async function fetchMovies() {
//   try {
//     const response = await fetch(
//       `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`
//     );
//     const data = await response.json();
//     return data.results;
//   } catch (error) {
//     console.error("Error fetching movies:", error);
//     return [];
//   }
// }

// // Fungsi untuk menampilkan film
// function displayMovies(movies) {
//   movieList.innerHTML = "";
//   movies.forEach((movie) => {
//     const movieCard = document.createElement("div");
//     movieCard.className =
//       "bg-gray-800 rounded-lg shadow-lg overflow-hidden transform transition-transform hover:scale-105";

//     movieCard.innerHTML = `
//             <img src="https://image.tmdb.org/t/p/w500/${
//               movie.poster_path
//             }" alt="${movie.title}" class="w-full h-auto object-cover">
//             <div class="p-4">
//                 <h2 class="text-xl font-bold mb-2">${movie.title}</h2>
//                 <p class="text-gray-400 text-sm">Rilis: ${
//                   movie.release_date
//                 }</p>
//                 <p class="mt-2 text-sm">${movie.overview.substring(
//                   0,
//                   100
//                 )}...</p>
//             </div>
//         `;
//     movieList.appendChild(movieCard);
//   });
// }

// // Panggil fungsi utama saat halaman dimuat
// async function init() {
//   const movies = await fetchMovies();
//   if (movies.length > 0) {
//     displayMovies(movies);
//   }
// }

// init();

// // ----- Versi dinamis -----
