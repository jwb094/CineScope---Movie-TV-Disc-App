// ==========================================
// TV Show Page
// ==========================================

import { useState, useEffect } from "react";
import Pagination from "../components/common/Pagination";
import TVCard from "../components/tv/TVCard";
import {
  getTVShowsByFilters,
  getPopularTVShows,
  getTVGenres,
} from "../services/tmdb";
export default function TVShows() {
  const [tvShows, setTVShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [tvGenres, setTVGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("");
  const [selectedRating, setSelectedRating] = useState("");

  // Fetch popular TV shows from TMDB API when the component mounts
  useEffect(() => {
    // Define an async function to fetch popular TV shows
    async function fetchTVShows() {
      try {
        setLoading(true);
        setError("");
        // Check if a genre or rating filter is selected
        if (selectedGenre || selectedRating) {
          const data = await getTVShowsByFilters(
            selectedGenre,
            selectedRating,
            page,
          );
          setTVShows(data.results);
          setTotalPages(Math.min(data.total_pages, 500));
        } else {
          // Fetch popular TV shows without any genre filter
          const data = await getPopularTVShows(page);
          setTVShows(data.results);
          setTotalPages(Math.min(data.total_pages, 500));
        }
        setLoading(false);
        setError("");
      } catch (error) {
        setError(error.message);
        // Log any errors that occur during the fetch operation
        console.error("Error fetching popular TV shows:", error);
      } finally {
        setLoading(false);
      }
    }
    // Call the fetchTVShows function to initiate the data fetch
    fetchTVShows();
    // Add the page state as a dependency to re-fetch movies when the page changes
  }, [page, selectedGenre, selectedRating]);

  useEffect(() => {
    async function fetchGenres() {
      try {
        const genresData = await getTVGenres();
        setTVGenres(genresData.genres);
      } catch (error) {
        console.error("Error fetching TV genres:", error);
      }
    }
    fetchGenres();
  }, []);
 

  return (
    <main className="page-main">
      <h1 className="text-3xl text-white font-bold mb-4">Popular TV Shows</h1>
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
        {/* map through the tvGenres array and create an option for each genre */}
        <option value="">All Genres</option>
        {tvGenres.map((genre) => (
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

     {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p className="text-red-500">Error: {error}</p>
      ) : tvShows.length > 0 ? (
        <>
          <div className="movies-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {tvShows.map((tvShow) => (
              <TVCard key={tvShow.id} tvShow={tvShow} />
            ))}
          </div>
          <Pagination setPage={setPage} pageNo={page} totalPages={totalPages} />
        </>
      ) : (
        <p className="text-white">No TV shows found.</p>
      )}
    </main>
  );
}
