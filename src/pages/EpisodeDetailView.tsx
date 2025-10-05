import { useQuery } from "@tanstack/react-query";
import { Link, useParams, useNavigate } from "react-router-dom";
import { fetchEpisodes } from "../api/RickAndMortyApi";
import type { Episode } from "../types/types";

function idFromUrl(url: string) {
  return url.split("/").pop();
}

export default function EpisodeDetailView() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, isLoading, error } = useQuery<Episode>({
    queryKey: ["episode", id],
    queryFn: () => fetchEpisodes(id || "") as Promise<Episode>,
    enabled: !!id,
  });

  if (isLoading)
    return <div className="p-6 text-center text-slate-600 animate-pulse">Loading episode...</div>;
  if (error)
    return <div className="p-6 text-center text-red-600">Error loading episode</div>;
  if (!data)
    return <div className="p-6 text-center">Episode not found</div>;

  return (
    <main className="max-w-3xl mx-auto py-10 px-6">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-sm text-slate-600 hover:text-slate-800 underline"
      >
        ← Back
      </button>

      {/* Episode Info */}
      <h1 className="text-3xl font-bold text-slate-800">{data.name}</h1>
      <div className="mt-1 text-slate-500 text-sm">
        {data.episode} — {data.air_date}
      </div>

      {/* Characters */}
      <section className="mt-8">
        <h2 className="text-lg font-semibold text-slate-800">
          Characters in this episode
        </h2>
        <ul className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
          {data.characters && data.characters.length > 0 ? (
            data.characters.slice(0, 50).map((url) => {
              const cid = idFromUrl(url);
              return (
                <li key={url} className="p-3 border rounded-lg bg-white shadow-sm hover:shadow-md transition">
                  <Link to={`/character/${cid}`} className="text-sm font-medium text-green-700 hover:underline">
                    Character {cid}
                  </Link>
                </li>
              );
            })
          ) : (
            <li className="text-sm opacity-60">No characters found.</li>
          )}
        </ul>
      </section>
    </main>
  );
}
