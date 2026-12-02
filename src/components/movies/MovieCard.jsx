import { Link } from "react-router-dom";
import { useWatchlist } from "../../hooks/useWatchlist";
export default function MovieCard({ movie }) {
  const { watchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();
  // Check if the movie is already in the watchlist
  const isInWatchlist = watchlist.some(
    (item) => item.id === movie.id && item.media_type === "movie",
  );
  // Function to handle adding or removing a movie from the watchlist
  function handleWatchlistClick() {
    if (isInWatchlist) {
      removeFromWatchlist(movie.id, "movie");
    } else {
      addToWatchlist({ ...movie, media_type: "movie" });
    }
  }

  // Function to format the release date from "YYYY-MM-DD" to "DD-MM-YY"
  function formatReleaseDate(date) {
    if (!date) return "N/A";

    const [year, month, day] = date.split("-");
    return year && month && day ? `${day}.${month}.${year.slice(-2)}` : date;
  }
  return (
    <section
      className="movie-card  
     rounded-lg overflow-hidden shadow-md bg-slate-700 h-full text-white 
     hover:bg-slate-500 hover:text-black hover:scale-95 transition-all duration-300 ease-in-out"
    >
      <Link to={`/movie/${movie.id}`}>
        <img
          className="object-cover w-full"
          src={
            movie.poster_path
              ? `https://image.tmdb.org/t/p/w200${movie.poster_path}`
              : "/no-poster.svg"
          }
          alt={movie.title}
          loading="lazy"
        />
        <div className="movie-details flex flex-col gap-2 px-2 py-4">
          <h2 className="text-lg font-bold pt-2">{movie.title}</h2>
          <p className="  font-semibold">
            Rating:{" "}
            <span className="text-yellow-400">
              {movie.vote_average != null
                ? movie.vote_average.toFixed(1)
                : "N/A"}
            </span>
          </p>
          <p>Release Date: {formatReleaseDate(movie.release_date)}</p>
        </div>
      </Link>
      <div className="px-2 pb-4">
        <button
          type="button"
          aria-label={
            isInWatchlist
              ? `Remove ${movie.title} from watchlist`
              : `Add ${movie.title} to watchlist`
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
