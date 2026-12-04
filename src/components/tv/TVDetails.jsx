import ReviewCarousel from "../common/ReviewCarousel";

export default function TVDetails({ tvDetails, tvCredits, tvReviews }) {
  const today = new Date().toISOString().slice(0, 10);
  const numberedSeasons =
    tvDetails?.seasons?.filter(
      (season) =>
        /^season\s*[1-9]\d*$/i.test(season.name.trim()) &&
        season.air_date &&
        season.air_date <= today,
    ) ?? [];

  return (
    <>
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
        {tvDetails?.name ?? "TV Show Details"}
      </h1>
      {tvDetails?.tagline && (
        <p className="mt-2 text-sm italic text-slate-200 sm:text-base">
          {tvDetails.tagline}
        </p>
      )}
      {tvDetails?.genres?.length > 0 && (
        <p className="mt-2 text-sm text-slate-300 sm:text-base">
          Genres: {tvDetails.genres.map((genre) => genre.name).join(", ")}
        </p>
      )}
      {tvDetails?.created_by?.length > 0 && (
        <p className="mt-2 text-sm text-white sm:text-base">
          <span>
            Created by:{" "}
            {tvDetails.created_by.map((creator) => creator.name).join(", ")}
          </span>
        </p>
      )}
      {tvDetails?.status && (
        <p className="mt-2 text-sm text-white sm:text-base">
          Status: {tvDetails.status}
        </p>
      )}
      {tvDetails?.overview && (
        <p className="mt-4 max-w-4xl text-sm leading-relaxed text-white sm:text-base">
          {tvDetails.overview}
        </p>
      )}
      {tvDetails?.production_companies?.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-3 text-xl font-semibold text-white sm:text-2xl">
            Production
          </h2>
          <ul className="flex flex-row flex-wrap gap-4">
            {tvDetails.production_companies.map((company) => (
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
      {numberedSeasons.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-3 text-xl font-semibold text-white sm:text-2xl">
            Seasons
          </h2>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {numberedSeasons.map((season) => (
              <li key={season.id} className="break-words text-white">
                <span className="font-semibold">{season.name}</span>
                <span className="ml-2 text-slate-300">
                  - {season.episode_count} episodes
                </span>
                {season.air_date && (
                  <span className="ml-2 text-slate-300">
                    (Aired {season.air_date})
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
      {tvCredits?.cast?.length > 0 ? (
        <section className="mt-6">
          <h2 className="mb-3 text-xl font-semibold text-white sm:text-2xl">
            Cast
          </h2>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tvCredits.cast.map((member, index) => (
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
      ) : (
        <p className="mt-6 text-sm text-slate-200 sm:text-base">
          No cast information available.
        </p>
      )}

      <ReviewCarousel reviews={tvReviews?.results} mediaLabel="TV Show" />
    </>
  );
}
