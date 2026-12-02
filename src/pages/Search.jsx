// ==========================================
// Search Page
// ==========================================

import { useEffect, useState } from "react";
import MovieCard from "../components/movies/MovieCard";
import TVCard from "../components/tv/TVCard";
import Pagination from "../components/common/Pagination";
import SkeletonGrid from "../components/common/SkeletonGrid";
import { searchMulti } from "../services/tmdb";

export default function Search() {
  // State variables for managing search results, pagination, loading state, and error messages
  const [page, setPage] = useState(1);
  const [searchResults, setSearchResults] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");

  // Function to handle changes in the search input field and update the searchQuery state
  function handleSearchInputChange(event) {
    setSearchQuery(event.target.value);
  }

  // Fetch movies based on the submitted search query and page number
  function handleSearchSubmit(event) {
    event.preventDefault();

    const trimmedQuery = searchQuery.trim();

    if (!trimmedQuery) return;

    setPage(1);
    setSubmittedQuery(searchQuery.trim());
  }

  useEffect(() => {
    // Workflow step 2: Stop here until the user submits a search query.
    if (!submittedQuery) return;

    // Workflow step 3: Create a controller so outdated requests can be cancelled.
    const controller = new AbortController();
    async function fetchSearchResults() {
      try {
        // Workflow step 4: Reset the previous error and show the loading state.
        setLoading(true);
        setError("");
        const data = await searchMulti(submittedQuery, page, {
          signal: controller.signal,
        });
        // Workflow step 5: Store the returned results and update pagination.
        setSearchResults(data.results);
        setTotalPages(Math.min(data.total_pages, 500));
      } catch (error) {
        // Workflow step 6: Ignore cancellation errors, but surface fetch errors.
        if (error.name !== "AbortError") {
          setError(error.message);
        }
      } finally {
        // Workflow step 7: End loading only if this request is still active.
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }
    fetchSearchResults();

    return () => {
      // Workflow step 8: Cancel the request on unmount or query/page changes.
      controller.abort();
    };
  }, [submittedQuery, page]);

  return (
    <main className="page-main">
      <h1 className="text-white text-3xl font-bold mb-6">
        Search movies and TV shows
      </h1>
      <form onSubmit={handleSearchSubmit} className="mb-4">
        <input
          type="text"
          value={searchQuery}
          onChange={handleSearchInputChange}
          placeholder="Search for movies and TV shows..."
          className="px-4 py-2 rounded-lg w-full bg-amber-50 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </form>
      {loading ? (
        <SkeletonGrid count={10} />
      ) : error ? (
        <p className="text-red-500">Error: {error}</p>
      ) : searchResults.length > 0 ? (
        <>
          <div className="movies-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {searchResults.map((result) =>
              result.media_type === "movie" ? (
                <MovieCard key={`${result.media_type}-${result.id}`} movie={result} />
              ) : result.media_type === "tv" ? (
                <TVCard key={`${result.media_type}-${result.id}`} tvShow={result} />
              ) : null,
            )}
          </div>
          <Pagination setPage={setPage} pageNo={page} totalPages={totalPages} />
        </>
      ) : submittedQuery ? (
        <p className="text-white">No movies or TV shows found.</p>
      ) : null}
    </main>
  );
}
