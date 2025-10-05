import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import CharactersList from "./pages/CharactersList";
import CharacterDetailView from "./pages/CharacterDetailView";
import EpisodeDetailView from "./pages/EpisodeDetailView";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
        {/* Sticky header */}
        <Header />

        {/* Page content */}
        <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-8">
          <Routes>
            <Route path="/" element={<CharactersList />} />
            <Route path="/character/:id" element={<CharacterDetailView />} />
            <Route path="/episode/:id" element={<EpisodeDetailView />} />
            <Route
              path="*"
              element={<div className="p-6 text-center text-slate-500">Page not found</div>}
            />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t text-sm text-slate-500 py-4 text-center">
          Built with ❤️ using React + TypeScript + React Query
        </footer>
      </div>
    </BrowserRouter>
  );
}
