
// ==========================================
// Main Application Component
// ==========================================

import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Application routes */}

                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;

