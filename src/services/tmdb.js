
const BASE_URL = "https://api.themoviedb.org/3";

const ACCESS_TOKEN = import.meta.env.VITE_TMDB_ACCESS_TOKEN;

async function tmdbFetch(endpoint,options = {}) {
  if (!ACCESS_TOKEN) {
    throw new Error("TMDB API access token is missing.");
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${ACCESS_TOKEN}`,
    },
    signal: options.signal
  });

  if (!response.ok) {
    throw new Error(`TMDB API Error: ${response.status}`);
  }

  return response.json();
}

export function getPopularMovies(page = 1) {
  return tmdbFetch(`/movie/popular?language=en-US&page=${page}`);
}

export function getPopularTVShows(page = 1) {
  return tmdbFetch(`/tv/popular?language=en-US&page=${page}`);
}


export function searchMovies(query, page = 1) {
  return tmdbFetch(`/search/movie?query=${encodeURIComponent(query)}&page=${page}`);
}

export function searchTVShows(query, page = 1) {
  return tmdbFetch(`/search/tv?query=${encodeURIComponent(query)}&page=${page}`);

}

export function searchMulti(query, page = 1, options = {}) {
  return tmdbFetch(
    `/search/multi?query=${encodeURIComponent(query)}&page=${page}`,
    options
  );
}