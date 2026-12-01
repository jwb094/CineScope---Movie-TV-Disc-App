import {
  getMovieDetails,
  getMovieCredits,
  getMovieReviews,
} from "../services/tmdb";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import MovieDetails from "../components/movies/MovieDetails";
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
              getMovieReviews(id, { signal: controller.signal })
            ]);
            setMovieDetails(detailsData);
            setMovieCredits(creditsData);
            setMovieReviews(reviewsData);
          } catch (error) {
            if (error.name !== "AbortError") {
            setError(error.message);
            }
          } finally {
            setLoading(false);
          }
        }
    
        fetchMovieDetails();
        return () => {
          controller.abort(); // Abort the fetch request if the component unmounts or the id changes
        };
      }, [id]);

  return (
        <main
          className="min-h-screen bg-slate-800 bg-top bg-no-repeat px-4 py-8 sm:px-8 lg:px-32"
          style={{
            backgroundImage: movieDetails?.backdrop_path
              ? `linear-gradient(rgba(15, 23, 42, 0.35), rgba(15, 23, 42, 0.85)), url("https://image.tmdb.org/t/p/original${movieDetails.backdrop_path}")`
              : undefined,
            backgroundSize: "cover",
          }}
        >
          {loading ? (
            <p className="text-white">Loading...</p>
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
  )
}

export default MoviePage