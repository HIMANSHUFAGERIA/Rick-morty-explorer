import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate, useParams } from "react-router-dom";
import { fetchCharacter, fetchEpisodes, idFromUrl } from "../api/RickAndMortyApi";
import React from "react";
import type { Episode } from "../types/types";

export default function CharacterDetailView() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    data: character,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["character", id],
    queryFn: () => fetchCharacter(id || ""),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });

  // fetch episodes for the character
  const episodeIds = React.useMemo(
    () =>
      character
        ? character.episode.map((u) => idFromUrl(u)).join(",")
        : "",
    [character]
  );

  const {
    data: episodesData = [],
    isLoading: episodesLoading,
    error: episodesError,
  } = useQuery({
    queryKey: ["episodes", episodeIds],
    queryFn: () => fetchEpisodes(episodeIds),
    enabled: !!episodeIds,
  });

  if (isLoading)
    return <div className="p-6 text-center text-slate-600">Loading character...</div>;
  if (error)
    return (
      <div className="p-6 text-center text-red-600">
        Error loading character: {(error as Error).message}
      </div>
    );
  if (!character)
    return <div className="p-6 text-center">Character not found</div>;

  return (
    <main className="max-w-4xl mx-auto py-8 px-6">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-sm text-green-600 hover:underline"
      >
        ← Back
      </button>

      {/* Character Card */}
      <div className="flex gap-6 bg-white shadow rounded-xl p-6">
        <img
          src={character.image}
          alt={character.name}
          className="w-48 h-48 rounded-lg object-cover shadow"
        />
        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-2">{character.name}</h1>
          <p className="text-sm text-slate-600 mb-4">
            {character.species} — {character.status} — {character.gender}
          </p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            <div>
              <span className="font-semibold">Origin:</span>{" "}
              {character.origin.name}
            </div>
            <div>
              <span className="font-semibold">Location:</span>{" "}
              {character.location.name}
            </div>
            <div>
              <span className="font-semibold">Type:</span>{" "}
              {character.type || "—"}
            </div>
          </div>
        </div>
      </div>

      {/* Episodes */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold mb-4">Episodes</h2>
        {episodesLoading && (
          <div className="py-2 text-slate-600">Loading episodes...</div>
        )}
        {episodesError && (
          <div className="text-red-600 py-2">Error loading episodes</div>
        )}
        <ul className="grid gap-3 sm:grid-cols-2">
          {episodesData.map((ep) => (
            <li
              key={ep.id}
              className="p-4 border rounded-lg hover:shadow-md transition bg-white"
            >
              <Link
                to={`/episode/${ep.id}`}
                className="font-medium text-green-600 hover:underline"
              >
                {ep.episode} — {ep.name}
              </Link>
              <div className="text-sm text-slate-500 mt-1">
                Air date: {ep.air_date}
              </div>
            </li>
          ))}
          {episodesData.length === 0 && (
            <li className="text-sm opacity-60">No episodes found.</li>
          )}
        </ul>
      </section>
    </main>
  );
}
