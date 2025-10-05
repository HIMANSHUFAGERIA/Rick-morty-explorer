export default function SearchBar({
  value,
  onChange,
  onClear,
}: {
  value: string;
  onChange: (v: string) => void;
  onClear: () => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <input
        aria-label="Search characters by name"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search characters by name..."
        className="px-4 py-2 border border-slate-300 rounded-lg shadow-sm w-80 focus:outline-none focus:ring-2 focus:ring-green-500"
      />
      {value && (
        <button
          onClick={onClear}
          className="px-3 py-2 bg-slate-100 border border-slate-300 rounded-lg text-sm hover:bg-slate-200 transition"
        >
          Clear
        </button>
      )}
    </div>
  );
}
