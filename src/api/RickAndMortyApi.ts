const API_BASE = "https://rickandmortyapi.com/api";
import type { CharactersResponse, Character, Episode } from "../types/types";


async function fetchCharacters({ pageParam = 1, queryKey }: any): Promise<CharactersResponse> {
const [_key, { name }] = queryKey as [string, { name: string }];
const url = new URL(`${API_BASE}/character`);
url.searchParams.set("page", String(pageParam));
if (name) url.searchParams.set("name", name);


const res = await fetch(url.toString());
if (!res.ok) {
const errText = await res.text();
throw new Error(`API error: ${res.status} ${errText}`);
}
return res.json();
}


async function fetchCharacter(id: string): Promise<Character> {
const res = await fetch(`${API_BASE}/character/${id}`);
if (!res.ok) throw new Error(`Character ${id} not found`);
return res.json();
}


async function fetchEpisodes(ids: string): Promise<Episode[] | Episode> {
  if (!ids) return [];
  const res = await fetch(`${API_BASE}/episode/${ids}`);
  if (!res.ok) throw new Error("Failed to load episodes");
  const json = await res.json();
  // Normalize: single object → wrap in array
  return Array.isArray(json) ? json : [json];
}



// Helper to extract id from resource URL (the API returns full urls)
function idFromUrl(url: string) {
const parts = url.split("/");
return parts[parts.length - 1];
}

export {
    fetchCharacter,
    fetchCharacters,
    fetchEpisodes,
    idFromUrl
}