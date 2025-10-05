import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo / Title */}
        <Link
          to="/"
          className="text-xl sm:text-2xl font-bold text-green-600 hover:text-green-700 transition-colors"
        >
          Rick & Morty Explorer
        </Link>

        {/* Nav links */}
        <nav className="flex items-center gap-4 text-sm font-medium text-slate-600">
          <a
            href="https://rickandmortyapi.com/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-green-600 transition-colors"
          >
            API Docs
          </a>
          <span className="opacity-60">Demo</span>
        </nav>
      </div>
    </header>
  );
}
