import { Link } from "react-router-dom";
import WatchlistButton from "../common/WatchlistButton";
import { formatReleaseDate } from "../../utils/date";

export default function MovieCard({ movie }) {
  return (
    <section
      className="movie-card  
     rounded-lg overflow-hidden shadow-md bg-slate-700 h-full text-white 
     hover:bg-slate-500 hover:text-black hover:scale-95 transition-all duration-300 ease-in-out"
    >
      <Link to={`/movie/${movie.id}`} className="flex flex-1 flex-col">
        <img
          className="aspect-2/3 w-full object-cover"
          src={
            movie.poster_path
              ? `https://image.tmdb.org/t/p/w200${movie.poster_path}`
              : "/no-poster.svg"
          }
          alt={movie.title}
          loading="lazy"
        />
        <div className="movie-details flex flex-col gap-2 px-2 py-4">
          <h2 className="line-clamp-2 pt-2 text-sm font-bold sm:text-base lg:text-lg">
            {movie.title}
          </h2>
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
        <WatchlistButton
          item={movie}
          mediaType="movie"
          title={movie.title}
        />
      </div>
    </section>
  );
}
