import React from 'react'

export default function TVCard({ tvShow }) {
  return (
    <section
      className="tv-card   rounded-lg overflow-hidden shadow-md bg-slate-700 h-full text-white hover:bg-slate-500 hover:text-black hover:scale-95 transition-all duration-300 ease-in-out"
    >
      <img
        className="object-cover w-full"
        src={`https://image.tmdb.org/t/p/w200${tvShow.poster_path}`}
        alt={tvShow.name}
        loading="lazy"
      />
      <div className="tv-details flex flex-col gap-2 px-2 py-4">
        <h2 className="text-lg font-bold pt-2">{tvShow.name}</h2>
        <p className="  font-semibold">
          Rating: <span className="text-yellow-400">{tvShow.vote_average != null ? tvShow.vote_average.toFixed(1) : "N/A"}</span>
        </p>
        <p>First Air Date: {tvShow.first_air_date || "N/A"}</p>
      </div>
    </section>    
  )
}
