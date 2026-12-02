// ==========================================
// Home Page
// ==========================================

import { useState, useEffect } from "react";
import {
  getPopularMovies,
  getMovieGenres,
  getMoviesByFilters,
} from "../services/tmdb";
import MovieCard from "../components/movies/MovieCard";
import Pagination from "../components/common/Pagination";
import SkeletonGrid from "../components/common/SkeletonGrid";
function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [movieGenres, setMovieGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("");
  const [selectedRating, setSelectedRating] = useState("");
  // Fetch popular movies from TMDB API when the component mounts
  useEffect(() => {
    // Define an async function to fetch popular movies
    async function fetchMovies() {
      try {
        setLoading(true);
        setError("");
        // Check if a genre or rating filter is selected
        if (selectedGenre || selectedRating) {
          const data = await getMoviesByFilters(
            selectedGenre,
            selectedRating,
            page,
          );
          setMovies(data.results);
          setTotalPages(Math.min(data.total_pages, 500));
        } else {
          // Fetch popular movies without any genre filter
          const data = await getPopularMovies(page);
          setMovies(data.results);
          setTotalPages(Math.min(data.total_pages, 500));
        }
      } catch (error) {
        setError(error.message);
        // Log any errors that occur during the fetch operation
        console.error("Error fetching popular movies:", error);
      } finally {
        setLoading(false);
      }
    }
    // Call the fetchMovies function to initiate the data fetch
    fetchMovies();
    // Add the page state as a dependency to re-fetch movies when the page changes
  }, [page, selectedGenre, selectedRating]);

  useEffect(() => {
    async function fetchGenres() {
      try {
        const genresData = await getMovieGenres();
        setMovieGenres(genresData.genres);
      } catch (error) {
        console.error("Error fetching movie genres:", error);
      }
    }
    fetchGenres();
  }, []);
  return (
    <main className="min-h-screen  bg-slate-800 mx-auto px-32 py-8">
      <h1 className="text-white text-3xl font-bold mb-6">Popular Movies</h1>
      <select
        aria-label="Filter by genre"
        className=" my-6 rounded-2xl p-2 bg-slate-600 text-white border border-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        name=""
        id=""
        value={selectedGenre}
        onChange={(e) => {
          setSelectedGenre(e.target.value);
          setPage(1);
        }}
      >
        {/* map through the movieGenres array and create an option for each genre */}
        <option value="">All Genres</option>
        {movieGenres.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.name}
          </option>
        ))}
      </select>
      <select
        aria-label="Filter by minimum rating"
        className="my-6 ml-4 rounded-2xl border border-slate-500 bg-slate-600 p-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={selectedRating}
        onChange={(e) => {
          setSelectedRating(e.target.value);
          setPage(1);
        }}
      >
        <option value="">All Ratings</option>
        {[9, 8, 7, 6, 5].map((rating) => (
          <option key={rating} value={rating}>
            {rating}+
          </option>
        ))}
      </select>

      {/* Conditional rendering based on loading, error, and movies state */}
      {loading ? (
        <SkeletonGrid count={10} />
      ) : error ? (
        <p className="text-red-500">Error: {error}</p>
      ) : movies.length > 0 ? (
        <>
          <div className="movies-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
          <Pagination setPage={setPage} pageNo={page} totalPages={totalPages} />
        </>
      ) : (
        <p className="text-white">No movies found.</p>
      )}
    </main>
  );
}

export default Home;
