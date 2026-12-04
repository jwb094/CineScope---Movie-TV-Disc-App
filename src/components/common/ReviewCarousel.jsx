import { useEffect, useState } from "react";

export default function ReviewCarousel({ reviews, mediaLabel }) {
  const [shuffledReviews, setShuffledReviews] = useState([]);
  const [currentReview, setCurrentReview] = useState(0);

  useEffect(() => {
    const shuffled = [...(reviews ?? [])];

    for (let index = shuffled.length - 1; index > 0; index--) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[randomIndex]] = [
        shuffled[randomIndex],
        shuffled[index],
      ];
    }

    setShuffledReviews(shuffled.slice(0, 5));
    setCurrentReview(0);
  }, [reviews]);

  if (shuffledReviews.length === 0) return null;

  return (
    <section className="mt-6">
      <h2 className="mb-3 text-xl font-semibold text-white sm:text-2xl">
        Reviews
      </h2>
      <div
        className="overflow-hidden"
        aria-label={`${mediaLabel} reviews`}
        aria-roledescription="carousel"
      >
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
              <h3 className="break-words text-sm font-semibold text-white sm:text-base">
                {review.author}
              </h3>
              <p className="hide-scrollbar mt-2 max-h-64 overflow-y-auto whitespace-pre-line break-words text-sm leading-relaxed text-slate-200 sm:text-base">
                {review.content}
              </p>
            </li>
          ))}
        </ul>
      </div>
      {shuffledReviews.length > 1 && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            className="rounded bg-white px-3 py-2 text-sm text-slate-900 sm:text-base disabled:cursor-not-allowed disabled:opacity-50"
            disabled={currentReview === 0}
            onClick={() => setCurrentReview((index) => Math.max(index - 1, 0))}
          >
            Previous
          </button>
          <span className="text-center text-sm text-slate-200 sm:text-base">
            Review {currentReview + 1} of {shuffledReviews.length}
          </span>
          <button
            type="button"
            className="rounded bg-white px-3 py-2 text-sm text-slate-900 sm:text-base disabled:cursor-not-allowed disabled:opacity-50"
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
  );
}
