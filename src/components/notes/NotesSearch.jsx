import {
  Search,
} from "lucide-react";

function NotesSearch({
  search,
  setSearch,
}) {

  return (
    <div className="relative">

      {/* SEARCH ICON */}
      <Search
        size={18}
        className="
          absolute left-5 top-1/2
          z-10 -translate-y-1/2
          text-zinc-500
        "
      />

      {/* INPUT */}
      <input
        type="text"
        placeholder="Search notes, ideas, AI prompts..."
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
        className="
          w-full rounded-[24px]
          border border-white/10
          bg-white/5
          py-4 pl-14 pr-5
          text-sm text-white
          backdrop-blur-xl
          transition-all duration-300
          placeholder:text-zinc-500
          hover:border-white/20
          focus:border-violet-500
          focus:bg-white/[0.07]
          focus:outline-none
          focus:ring-4
          focus:ring-violet-500/10
        "
      />

    </div>
  );
}

export default NotesSearch;