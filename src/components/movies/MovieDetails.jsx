import ReviewCarousel from "../common/ReviewCarousel";

function MovieDetails({ movieDetails, movieCredits, movieReviews }) {
  const directors =
    movieCredits?.crew?.filter((member) => member.job === "Director") ?? [];

  return (
    <>
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
        {movieDetails?.title ?? "Movie Details"}
      </h1>
      {movieDetails?.tagline && (
        <p className="mt-2 text-sm italic text-slate-200 sm:text-base">
          {movieDetails.tagline}
        </p>
      )}
      {movieDetails?.genres?.length > 0 && (
        <p className="mt-2 text-sm text-slate-300 sm:text-base">
          Genres: {movieDetails.genres.map((genre) => genre.name).join(", ")}
        </p>
      )}
      {movieDetails?.created_by?.length > 0 && (
        <p className="mt-2 text-sm text-slate-300 sm:text-base">
          <span className="text-white">
            Created by:{" "}
            {movieDetails.created_by.map((creator) => creator.name).join(", ")}
          </span>
        </p>
      )}
      {movieDetails?.overview && (
        <p className="mt-4 max-w-4xl text-sm leading-relaxed text-white sm:text-base">
          {movieDetails.overview}
        </p>
      )}
      {movieDetails?.production_companies?.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-3 text-xl font-semibold text-white sm:text-2xl">
            Production
          </h2>
          <ul className="flex flex-row flex-wrap gap-4">
            {movieDetails.production_companies.map((company) => (
              <li key={company.id} className="break-words text-white">
                {company.name}
                {company.origin_country && (
                  <span className="ml-2 text-slate-300">
                    ({company.origin_country})
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {movieCredits?.cast?.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-3 text-xl font-semibold text-white sm:text-2xl">
            Cast
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {movieCredits.cast.slice(0, 10).map((member, index) => (
              <li
                key={`${member.id}-${index}`}
                className="break-words text-white"
              >
                <span className="font-semibold">{member.name}</span>
                {member.character && (
                  <span className="ml-2 text-slate-300">
                    as {member.character}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
      <ReviewCarousel reviews={movieReviews?.results} mediaLabel="Movie" />
    </>
  );
}

export default MovieDetails;
