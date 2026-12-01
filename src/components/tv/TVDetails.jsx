import { useEffect, useState } from "react";

export default function TVDetails({ tvDetails, tvCredits, tvReviews }) {
  const [shuffledReviews, setShuffledReviews] = useState([]);
  const [currentReview, setCurrentReview] = useState(0);
  const today = new Date().toISOString().slice(0, 10);
  const numberedSeasons =
    tvDetails?.seasons?.filter(
      (season) =>
        /^season\s*[1-9]\d*$/i.test(season.name.trim()) &&
        season.air_date &&
        season.air_date <= today,
    ) ?? [];

  useEffect(() => {
    const reviews = [...(tvReviews?.results ?? [])];

    for (let index = reviews.length - 1; index > 0; index--) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [reviews[index], reviews[randomIndex]] = [
        reviews[randomIndex],
        reviews[index],
      ];
    }

    setShuffledReviews(reviews.slice(0, 5));
    setCurrentReview(0);
  }, [tvReviews?.results]);

  return (
    <>
      <h1 className="text-3xl font-bold text-white">
        {tvDetails?.name ?? "TV Show Details"}
      </h1>
      {tvDetails?.tagline && (
        <p className="mt-2 italic text-slate-200">{tvDetails.tagline}</p>
      )}
      {tvDetails?.genres?.length > 0 && (
        <p className="mt-2 text-slate-300">
          Genres: {tvDetails.genres.map((genre) => genre.name).join(", ")}
        </p>
      )}
      {tvDetails?.created_by?.length > 0 && (
        <p>
          <span className="text-white">
            Created by:{" "}
            {tvDetails.created_by.map((creator) => creator.name).join(", ")}
          </span>
        </p>
      )}
      {tvDetails?.status && (
        <p className="mt-2 text-white">Status: {tvDetails.status}</p>
      )}
      {tvDetails?.overview && (
        <p className="mt-4 text-white">{tvDetails.overview}</p>
      )}
      {tvDetails?.production_companies?.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-3 text-2xl font-semibold text-white">Production</h2>
          <ul className="flex flex-row flex-wrap gap-4">
            {tvDetails.production_companies.map((company) => (
              <li key={company.id} className="text-white">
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
          <h2 className="mb-3 text-2xl font-semibold text-white">Seasons</h2>
          <ul className="flex flex-row flex-wrap gap-4">
            {numberedSeasons.map((season) => (
              <li key={season.id} className="text-white">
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
          <h2 className="mb-3 text-2xl font-semibold text-white">Cast</h2>
          <ul className="flex flex-col gap-4">
            {tvCredits.cast.map((member, index) => (
              <li key={`${member.id}-${index}`} className="text-white">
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
        <p className="mt-6 text-white">No cast information available.</p>
      )}
      
   

      {shuffledReviews.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-3 text-2xl font-semibold text-white">Reviews</h2>
          <div className="overflow-hidden"
             aria-label="TV Show reviews"
          aria-roledescription="carousel">
            <ul className="relative grid">
              {shuffledReviews.map((review, index) => (
                <li
                  key={review.id}
                  aria-hidden={index !== currentReview}
                  className={`col-start-1 row-start-1 w-full rounded-lg bg-slate-900/70 p-4 text-white transition-transform duration-500 ease-in-out ${
                    index === currentReview
                      ? "relative"
                      : "absolute inset-x-0 top-0"
                  }`}
                  style={{
                    transform: `translateX(${(index - currentReview) * 100}%)`,
                  }}
                >
                  <h3 className="font-semibold">{review.author}</h3>
                  <p className="hide-scrollbar mt-2 max-h-64 overflow-y-scroll whitespace-pre-line text-slate-200">
                    {review.content}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          {shuffledReviews.length > 1 && (
            <div className="mt-4 flex items-center justify-between">
              <button
                type="button"
                className="rounded bg-white px-3 py-2 text-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
                disabled={currentReview === 0}
                onClick={() =>
                  setCurrentReview((index) => Math.max(index - 1, 0))
                }
              >
                Previous
              </button>
              <span className="text-white">
                Review {currentReview + 1} of {shuffledReviews.length}
              </span>
              <button
                type="button"
                className="rounded bg-white px-3 py-2 text-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
                disabled={currentReview === shuffledReviews.length - 1}
                onClick={() =>
                  setCurrentReview((index) =>
                    Math.min(index + 1, shuffledReviews.length - 1),
                  )
                }
              >
                Next
              </button>
            </div>
          )}
        </section>
      )}
    </>
  );
}
