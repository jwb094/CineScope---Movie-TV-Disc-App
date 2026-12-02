import { Link } from "react-router-dom";

const footerLinks = [
  { label: "Home", to: "/" },
  { label: "Search", to: "/search" },
  { label: "TV Shows", to: "/tv-shows" },
  { label: "Watchlist", to: "/watchlist" },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-700 bg-slate-900 text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <Link to="/" className="text-xl font-bold text-white">
            CineScope
          </Link>
          <p className="mt-2 max-w-sm text-sm text-slate-400">
            Find your next favorite movie or TV show.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3">
          {footerLinks.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              className="text-sm transition-colors hover:text-blue-400"
            >
              {label}
            </Link>
          ))}
        </nav>

        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} CineScope
        </p>
      </div>
    </footer>
  );
}
