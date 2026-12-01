import { useEffect, useState } from "react";
import MovieCard from "../components/movies/MovieCard";
import TVCard from "../components/tv/TVCard";
import Pagination from "../components/common/Pagination";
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
    // If there is no submitted query, do not fetch search results
    if (!submittedQuery) return;

    const controller = new AbortController(); // Create an AbortController to allow cancellation of the fetch request.
    async function fetchSearchResults() {
      try {
        // Reset error and loading state before fetching new search results
        setError("");
        setLoading(true);
        const data = await searchMulti(submittedQuery, page, {
          signal: controller.signal,
        });
        setSearchResults(data.results);
        setTotalPages(Math.min(data.total_pages, 500));
      } catch (error) {
        // If the error is not an AbortError, set the error state to display the error message
        if (error.name !== "AbortError") {
          setError(error.message);
        }
      } finally {
        // Ensure that loading state is only updated if the fetch request was not aborted
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }
    fetchSearchResults();

    return () => {
      controller.abort(); // Cancel the fetch request if the component unmounts or the query changes
    };
  }, [submittedQuery, page]);

  console.log(searchResults);

  return (
    <main className="min-h-screen bg-slate-800 mx-auto px-32 py-8">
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
        <p className="text-white">Loading...</p>
      ) : error ? (
        <p className="text-red-500">Error: {error}</p>
      ) : searchResults.length > 0 ? (
        <>
          <div className="movies-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {searchResults.map((result) =>
              result.media_type === "movie" ? (
                <MovieCard key={result.id} movie={result} />
              ) : result.media_type === "tv" ? (
                <TVCard key={result.id} tvShow={result} />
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
