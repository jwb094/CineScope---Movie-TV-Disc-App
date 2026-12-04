
// ==========================================
// Main Application Component
// ==========================================

import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";

// Pages
import Home from "./pages/Home";
import Search from "./pages/Search";
import TVShows from "./pages/TVShows";
import MoviePage from "./pages/MoviePage";
import TVPage from "./pages/TVPage";
import Watchlist from "./pages/Watchlist";
function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col">
        <Navbar />

        <main className="flex-1">
          <Routes>
            {/* Application routes */}

            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Search />} />
            <Route path="/tv-shows" element={<TVShows />} />
            <Route path="/watchlist" element={<Watchlist />} />
            <Route path="/movie/:id" element={<MoviePage />} />
            <Route path="/tv/:id" element={<TVPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;

