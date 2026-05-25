const TMDB_KEY = "YOUR_TMDB_KEY_HERE";
async function fetchTamilMovies(page = 1) {
  const url = `https://api.themoviedb.org/3/discover/movie?api_key=${TMDB_KEY}&with_original_language=ta&sort_by=popularity.desc&page=${page}`;
  const response = await fetch(url);
  const data = await response.json();
  return data.results;
}