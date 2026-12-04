import { Link } from "react-router-dom";
import WatchlistButton from "../common/WatchlistButton";
import { formatReleaseDate } from "../../utils/date";

export default function TVCard({ tvShow }) {
  return (
<section className="tv-card flex flex-col rounded-lg overflow-hidden shadow-md bg-slate-700 h-full text-white hover:bg-slate-500 hover:text-black hover:scale-95 transition-all duration-300 ease-in-out">
     <Link to={`/tv/${tvShow.id}`} className="flex flex-1 flex-col">
        <img
          className="aspect-2/3 w-full object-cover"
          src={
            tvShow.poster_path
              ? `https://image.tmdb.org/t/p/w200${tvShow.poster_path}`
              : "/no-poster.svg"
          }
          alt={tvShow.name}
          loading="lazy"
        />
        <div className="tv-details flex flex-1 flex-col gap-2 px-2 py-4">
          <h2 className="line-clamp-2 pt-2 text-sm font-bold sm:text-base lg:text-lg">
            {tvShow.name}
          </h2>
          <p className="  font-semibold">
            Rating:{" "}
            <span className="text-yellow-400">
              {tvShow.vote_average != null
                ? tvShow.vote_average.toFixed(1)
                : "N/A"}
            </span>
          </p>
          <p>First Air Date: {formatReleaseDate(tvShow.first_air_date)}</p>
        </div>
      </Link>
      <div className="px-2 pb-4">
        <WatchlistButton
          item={tvShow}
          mediaType="tv"
          title={tvShow.name}
        />
      </div>
    </section>
  );
}
