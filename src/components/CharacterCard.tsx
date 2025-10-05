import { Link } from "react-router-dom";
import type { Character } from "../types/types";

export default function CharacterCard({ character }: { character: Character }) {
  return (
    <Link
      to={`/character/${character.id}`}
      className="block rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow bg-white"
    >
      <img
        src={character.image}
        alt={character.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold text-lg text-slate-800 mb-1">
          {character.name}
        </h3>
        <p className="text-sm text-slate-600 truncate">
          {character.species} — {character.status}
        </p>
      </div>
    </Link>
  );
}
