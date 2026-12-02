// ==========================================
// Movie Details Page
// ==========================================

import {
  getMovieDetails,
  getMovieCredits,
  getMovieReviews,
} from "../services/tmdb";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import MovieDetails from "../components/movies/MovieDetails";
import SkeletonGrid from "../components/common/SkeletonGrid";
function MoviePage() {
  const [movieDetails, setMovieDetails] = useState(null);
  const [movieCredits, setMovieCredits] = useState([]);
  const [movieReviews, setMovieReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { id } = useParams();
  useEffect(() => {
    if (!id) return;

    const controller = new AbortController(); // Create an AbortController to allow cancellation of the fetch request.

    async function fetchMovieDetails() {
      try {
        setLoading(true);
        setError("");

        const [detailsData, creditsData, reviewsData] = await Promise.all([
          getMovieDetails(id, { signal: controller.signal }),
          getMovieCredits(id, { signal: controller.signal }),
          getMovieReviews(id, { signal: controller.signal }),
        ]);
        setMovieDetails(detailsData);
        setMovieCredits(creditsData);
        setMovieReviews(reviewsData);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchMovieDetails();
    return () => {
      controller.abort(); // Abort the fetch request if the component unmounts or the id changes
    };
  }, [id]);

  return (
    <main
      className="page-main"
      style={{
        backgroundImage: movieDetails?.backdrop_path
          ? `linear-gradient(rgba(15, 23, 42, 0.35), rgba(15, 23, 42, 0.85)), url("https://image.tmdb.org/t/p/original${movieDetails.backdrop_path}")`
          : undefined,
        backgroundSize: "cover",
      }}
    >
      {loading ? (
        <SkeletonGrid count={10} />
      ) : error ? (
        <p className="text-red-500">Error: {error}</p>
      ) : (
        <MovieDetails
          movieDetails={movieDetails}
          movieCredits={movieCredits}
          movieReviews={movieReviews}
        />
      )}
    </main>
  );
}

export default MoviePage;
