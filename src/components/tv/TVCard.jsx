import { Link } from "react-router-dom";
import { useWatchlist } from "../../hooks/useWatchlist";

export default function TVCard({ tvShow }) {
  const { watchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();
  // Check if the TV show is already in the watchlist
  const isInWatchlist = watchlist.some(
    (item) => item.id === tvShow.id && item.media_type === "tv",
  );
  // Function to handle adding or removing a TV show from the watchlist
  function handleWatchlistClick() {
    if (isInWatchlist) {
      removeFromWatchlist(tvShow.id, "tv");
    } else {
      addToWatchlist({ ...tvShow, media_type: "tv" });
    }
  }

  return (
    <section className="tv-card   rounded-lg overflow-hidden shadow-md bg-slate-700 h-full text-white hover:bg-slate-500 hover:text-black hover:scale-95 transition-all duration-300 ease-in-out">
      <Link to={`/tv/${tvShow.id}`}>
        <img
          className="object-cover w-full"
          src={
            tvShow.poster_path
              ? `https://image.tmdb.org/t/p/w200${tvShow.poster_path}`
              : "/no-poster.svg"
          }
          alt={tvShow.name}
          loading="lazy"
        />
        <div className="tv-details flex flex-col gap-2 px-2 py-4">
          <h2 className="text-lg font-bold pt-2">{tvShow.name}</h2>
          <p className="  font-semibold">
            Rating:{" "}
            <span className="text-yellow-400">
              {tvShow.vote_average != null
                ? tvShow.vote_average.toFixed(1)
                : "N/A"}
            </span>
          </p>
          <p>First Air Date: {tvShow.first_air_date || "N/A"}</p>
        </div>
      </Link>
      <div className="px-2 pb-4">
        <button
          type="button"
          aria-label={
            isInWatchlist
              ? `Remove ${tvShow.name} from watchlist`
              : `Add ${tvShow.name} to watchlist`
          }
          onClick={handleWatchlistClick}
          className="rounded bg-blue-600 px-3 py-2 text-white hover:bg-blue-700"
        >
          {isInWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
        </button>
      </div>
    </section>
  );
}
