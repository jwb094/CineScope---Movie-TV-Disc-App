// Shared TMDB configuration and request helper
const BASE_URL = "https://api.themoviedb.org/3";
const ACCESS_TOKEN = import.meta.env.VITE_TMDB_ACCESS_TOKEN;

async function tmdbFetch(endpoint, options = {}) {
  if (!ACCESS_TOKEN) {
    throw new Error("TMDB API access token is missing.");
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${ACCESS_TOKEN}`,
    },
    signal: options.signal,
  });

  if (!response.ok) {
    throw new Error(`TMDB API Error: ${response.status}`);
  }

  return response.json();
}

// Movie endpoints
export function getPopularMovies(page = 1) {
  return tmdbFetch(`/movie/popular?language=en-US&page=${page}`);
}

export function getMovieGenres() {
  return tmdbFetch("/genre/movie/list?language=en-US");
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

export function getMovieDetails(movieId, options = {}) {
  return tmdbFetch(`/movie/${movieId}?language=en-GB`, options);
}

export function getMovieCredits(movieId, options = {}) {
  return tmdbFetch(`/movie/${movieId}/credits?language=en-GB`, options);
}

export function getMovieReviews(movieId, options = {}) {
  return tmdbFetch(`/movie/${movieId}/reviews?language=en-GB`, options);
}

// TV show endpoints
export function getPopularTVShows(page = 1) {
  return tmdbFetch(`/tv/popular?language=en-GB&page=${page}`);
}

export function getTVGenres() {
  return tmdbFetch("/genre/tv/list?language=en-GB");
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

export function getTVShowDetails(tvShowId, options = {}) {
  return tmdbFetch(`/tv/${tvShowId}?language=en-GB`, options);
}

export function getTVShowCredits(tvShowId, options = {}) {
  return tmdbFetch(`/tv/${tvShowId}/credits?language=en-GB`, options);
}



export function getTVShowReviews(tvShowId, options = {}) {
  return tmdbFetch(`/tv/${tvShowId}/reviews?language=en-GB`, options);
}

// Search endpoints
export function searchMulti(query, page = 1, options = {}) {
  return tmdbFetch(
    `/search/multi?query=${encodeURIComponent(query)}&page=${page}`,
    options,
  );
}
