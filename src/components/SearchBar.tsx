import { FormEvent, useState } from "react";

type SearchBarProps = {
  onSearch: (query: string) => void;
  message: string | null;
};

export function SearchBar({ onSearch, message }: SearchBarProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <label htmlFor="company-search" className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-200/70">
        Search company
      </label>
      <div className="flex overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] focus-within:border-teal-300/70">
        <input
          id="company-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try NVIDIA, OpenAI, ABB..."
          className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-slate-100 outline-none placeholder:text-slate-500"
        />
        <button
          type="submit"
          className="border-l border-white/10 bg-teal-300 px-4 text-sm font-bold text-slate-950 transition hover:bg-teal-200"
        >
          Go
        </button>
      </div>
      {message ? (
        <p className="rounded-xl border border-amber-300/20 bg-amber-300/10 px-3 py-2 text-xs leading-relaxed text-amber-100">
          {message}
        </p>
      ) : null}
    </form>
  );
}
