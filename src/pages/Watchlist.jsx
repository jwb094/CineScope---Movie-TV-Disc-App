// ==========================================
// Watchlist Page
// ==========================================

import { useWatchlist } from "../hooks/useWatchlist";
import MovieCard from "../components/movies/MovieCard";
import TVCard from "../components/tv/TVCard";

function Watchlist() {
 const { watchlist, clearWatchlist } = useWatchlist();
function handleClearWatchlist() {
  const confirmed = window.confirm(
    "Are you sure you want to clear your entire watchlist?"
  );

  if (confirmed) {
    clearWatchlist();
  }
}

  return (
    <main className="page-main">
      <h1 className="mb-6 text-3xl font-bold text-white">My Watchlist</h1>

      {watchlist.length === 0 ? (
        <p className="text-white">Your watchlist is currently empty.</p>
      ) : (
        <>
          <button
            type="button"
            onClick={handleClearWatchlist}
            className="mb-6 rounded bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700"
          >
            Clear Watchlist
          </button>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {watchlist.map((result) =>
              result.media_type === "movie" ? (
                <MovieCard
                  key={`${result.media_type}-${result.id}`}
                  movie={result}
                />
              ) : result.media_type === "tv" ? (
                <TVCard
                  key={`${result.media_type}-${result.id}`}
                  tvShow={result}
                />
              ) : null,
            )}
          </div>
        </>
      )}
    </main>
  );
}

export default Watchlist;
