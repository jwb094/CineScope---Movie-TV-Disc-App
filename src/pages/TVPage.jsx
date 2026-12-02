// ==========================================
// TV Deatils Page
// ==========================================

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  getTVShowDetails,
  getTVShowCredits,
  getTVShowReviews,
} from "../services/tmdb";
import TVDetails from "../components/tv/TVDetails";
import SkeletonGrid from "../components/common/SkeletonGrid";

function TVPage() {
  const [tvDetails, setTvDetails] = useState(null);
  const [tvCredits, setTvCredits] = useState([]);
  const [tvReviews, setTvReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { id } = useParams();

  useEffect(() => {
    if (!id) return;

    const controller = new AbortController(); // Create an AbortController to allow cancellation of the fetch request.
    async function fetchTVDetails() {
      try {
        setLoading(true);
        setError("");
        const [detailsData, creditsData, reviewsData] = await Promise.all([
          getTVShowDetails(id, { signal: controller.signal }),
          getTVShowCredits(id, { signal: controller.signal }),
          getTVShowReviews(id, { signal: controller.signal }),
        ]);
        setTvDetails(detailsData);
        setTvCredits(creditsData);
        setTvReviews(reviewsData);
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

    fetchTVDetails();
    return () => {
      controller.abort(); // Abort the fetch request if the component unmounts or the id changes
    };
  }, [id]);
  return (
    <main
      className="page-main"
      style={{
        backgroundImage: tvDetails?.backdrop_path
          ? `linear-gradient(rgba(15, 23, 42, 0.75), rgba(15, 23, 42, 0.9)), url("https://image.tmdb.org/t/p/original${tvDetails.backdrop_path}")`
          : undefined,
        backgroundSize: "cover",
      }}
    >
      {loading ? (
        <SkeletonGrid count={10} />
      ) : error ? (
        <p className="text-red-500">Error: {error}</p>
      ) : (
        <TVDetails
          tvDetails={tvDetails}
          tvCredits={tvCredits}
          tvReviews={tvReviews}
        />
      )}
    </main>
  );
}

export default TVPage;
