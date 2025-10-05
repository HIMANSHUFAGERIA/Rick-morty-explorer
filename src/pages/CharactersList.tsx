import { useState, useEffect } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import SearchBar from "../components/SearchBar";
import { fetchCharacters } from "../api/RickAndMortyApi";
import CharacterCard from "../components/CharacterCard";
import { useSearchParams } from "react-router-dom";

export default function CharactersList() {
  const [search, setSearch] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

  // Sync with query params on first load
  useEffect(() => {
    const q = searchParams.get("q") || "";
    setSearch(q);
  }, []);

  const handleSearch = (value: string) => {
    setSearch(value);
    setSearchParams(value ? { q: value } : {});
  };

  const {
    data,
    error,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["characters", { name: search }],
    queryFn: ({ pageParam = 1 }) =>
      fetchCharacters({
        pageParam,
        queryKey: ["characters", { name: search }],
      }),
    getNextPageParam: (lastPage) => {
      if (!lastPage.info.next) return undefined;
      try {
        const u = new URL(lastPage.info.next);
        const p = u.searchParams.get("page");
        return p ? Number(p) : undefined;
      } catch (e) {
        return undefined;
      }
    },
    keepPreviousData: true,
    staleTime: 1000 * 60 * 2,
  });

  return (
    <main className="max-w-6xl mx-auto py-10 px-6">
      {/* Header + Search */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <h2 className="text-2xl font-bold tracking-tight text-slate-800">
          Characters
        </h2>
        <SearchBar
          value={search}
          onChange={handleSearch}
          onClear={() => handleSearch("")}
        />
      </div>

      {/* Loading / Error */}
      {isLoading && (
        <div className="p-6 text-center text-slate-600 animate-pulse">
          Loading characters...
        </div>
      )}
      {error && (
        <div className="p-6 text-center text-red-600">
          Error loading characters: {(error as Error).message}
        </div>
      )}

      {/* Character Grid */}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {data?.pages
          .flatMap((p) => p.results)
          .map((c) => (
            <CharacterCard key={c.id} character={c} />
          ))}
      </div>

      {/* Pagination */}
      <div className="mt-10 flex justify-center">
        {hasNextPage ? (
          <button
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="px-6 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {isFetchingNextPage ? "Loading more..." : "Load more"}
          </button>
        ) : (
          <div className="text-sm opacity-60">No more characters.</div>
        )}
      </div>
    </main>
  );
}
