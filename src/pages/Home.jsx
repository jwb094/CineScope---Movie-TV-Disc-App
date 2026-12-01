
// ==========================================
// Home Page
// ==========================================

import {useState,useEffect} from "react";
import {getPopularMovies} from "../services/tmdb";
import MovieCard from "../components/movies/MovieCard";



function Home() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    // Fetch popular movies from TMDB API when the component mounts
    useEffect(() => {
        // Define an async function to fetch popular movies
        async function fetchMovies() {
            try {
                 setLoading(true);
                // Call the getPopularMovies function to fetch data
                const data = await getPopularMovies();
                setMovies(data.results);
                setLoading(false);
            } catch (error) {
                setLoading(false);
                setError(error.message);
                // Log any errors that occur during the fetch operation
                console.error("Error fetching popular movies:", error);
            }
        }
        // Call the fetchMovies function to initiate the data fetch
        fetchMovies();
        // The empty dependency array ensures this effect runs only once when the component mounts
    }, []);
    return (
      <main className="min-h-screen  bg-slate-800 mx-auto px-32 py-8">
          <h1 className="text-white text-3xl font-bold mb-6">Popular Movies</h1>
            {/* Conditional rendering based on loading, error, and movies state */}
            {loading ? (
                <p>Loading...</p>
            ) : error ? (
                <p className="text-red-500">Error: {error}</p>
            ) : movies.length > 0 ? (
                <div className="movies-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {movies.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            ) :  <p className="text-white">No movies found.</p>}
        </main>
 
    );
}

export default Home;
                          