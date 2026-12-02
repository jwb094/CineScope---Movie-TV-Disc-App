
import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `transition-colors duration-200 hover:text-blue-400 ${
      isActive ? "text-blue-400 font-semibold" : "text-white"
    }`;

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="bg-slate-900 shadow-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Brand */}
        <NavLink
          to="/"
          className="text-2xl font-bold text-white"
          onClick={handleLinkClick}
        >
          CineScope
        </NavLink>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-6 md:flex">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/search" className={navLinkClass}>
            Search
          </NavLink>

          <NavLink to="/tv-shows" className={navLinkClass}>
            TV Shows
          </NavLink>

          <NavLink to="/watchlist" className={navLinkClass}>
            Watchlist
          </NavLink>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="text-white md:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((previous) => !previous)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile navigation */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="flex flex-col gap-4 border-t border-slate-700 px-6 py-4 md:hidden"
        >
          <NavLink to="/" end className={navLinkClass} onClick={handleLinkClick}>
            Home
          </NavLink>

          <NavLink to="/search" className={navLinkClass} onClick={handleLinkClick}>
            Search
          </NavLink>

          <NavLink to="/tv-shows" className={navLinkClass} onClick={handleLinkClick}>
            TV Shows
          </NavLink>

          <NavLink
            to="/watchlist"
            className={navLinkClass}
            onClick={handleLinkClick}
          >
            Watchlist
          </NavLink>
        </div>
      )}
    </header>
  );
}
