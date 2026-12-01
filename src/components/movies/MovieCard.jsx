import React from "react";

export default function MovieCard({ movie }) {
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
      <img
        className="object-cover w-full"
        src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
        alt={movie.title}
        loading="lazy"
      />
      <div className="movie-details flex flex-col gap-2 px-2 py-4">
        <h2 className="text-lg font-bold pt-2">{movie.title}</h2>
        <p className="  font-semibold">
          Rating: <span className="text-yellow-400">{movie.vote_average != null ? movie.vote_average.toFixed(1) : "N/A"}</span>
        </p>
        <p>Release Date: {formatReleaseDate(movie.release_date)}</p>
      </div>
    </section>
  );
}
