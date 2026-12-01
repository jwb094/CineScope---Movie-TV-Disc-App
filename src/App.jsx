
// ==========================================
// Main Application Component
// ==========================================

import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";

// Pages
import Home from "./pages/Home";
import Search from "./pages/Search";
import TVShows from "./pages/TVShows";
function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Application routes */}

                <Route path="/" element={<Home />} />
                <Route path="/search" element={<Search />} />
                <Route path="/tv-shows" element={<TVShows />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;

