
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


export function getMovieGenres() {
  return tmdbFetch("/genre/movie/list?language=en-US");
}

export function getTVGenres() {
  return tmdbFetch("/genre/tv/list?language=en-US");
} 

export function getMoviesByGenre(genreId, page = 1) {
  return tmdbFetch(`/discover/movie?with_genres=${genreId}&page=${page}`);
}

export function getTVShowsByGenre(genreId, page = 1) {
  return tmdbFetch(`/discover/tv?with_genres=${genreId}&page=${page}`);
} 


export function getMovieByRating(minRating, page = 1) {
  return tmdbFetch(`/discover/movie?vote_average.gte=${minRating}&page=${page}`);
}

export function getTVShowsByRating(minRating, page = 1) {
  return tmdbFetch(`/discover/tv?vote_average.gte=${minRating}&page=${page}`);
} 

export function getTVShowsByFilters(genreId, minRating, page = 1) {
  const params = new URLSearchParams();

  if (genreId) {
    params.append("with_genres", genreId);
  }

  if (minRating) {
    params.append("vote_average.gte", minRating);
  }

  params.append("page", page);

  return tmdbFetch(`/discover/tv?${params.toString()}`);
} 

export function getMoviesByFilters(genreId, minRating, page = 1) {
  const params = new URLSearchParams();

  if (genreId) {
    params.append("with_genres", genreId);
  }

  if (minRating) {
    params.append("vote_average.gte", minRating);
  }

  params.append("page", page);

  return tmdbFetch(`/discover/movie?${params.toString()}`);
}