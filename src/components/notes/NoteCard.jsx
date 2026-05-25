import {
  Pin,
  Trash2,
  Pencil,
  Calendar,
} from "lucide-react";

function NoteCard({
  note,
  onDelete,
  onEdit,
  onPin,
}) {

  const colors = {
    violet:
      "from-violet-500/20 to-fuchsia-500/10 border-violet-500/20",

    emerald:
      "from-emerald-500/20 to-teal-500/10 border-emerald-500/20",

    orange:
      "from-orange-500/20 to-red-500/10 border-orange-500/20",

    blue:
      "from-sky-500/20 to-indigo-500/10 border-sky-500/20",
  };

  return (
    <div
      className={`
        card bg-gradient-to-br
        ${colors[note.color]}
        p-6
      `}
    >

      {/* TOP */}
      <div className="mb-5 flex items-start justify-between gap-4">

        <div>

          <h3 className="text-xl font-bold">
            {note.title}
          </h3>

          <div className="mt-3 flex items-center gap-2 text-sm text-zinc-400">

            <Calendar size={14} />

            {note.date}

          </div>

        </div>

        {/* PIN */}
        <button
          onClick={() =>
            onPin(note.id)
          }
          className={`
            rounded-xl p-2 transition-all

            ${
              note.pinned
                ? "bg-yellow-500/20 text-yellow-400"
                : "bg-white/5 text-zinc-500"
            }
          `}
        >

          <Pin size={16} />

        </button>

      </div>

      {/* CONTENT */}
      <p className="mb-6 line-clamp-6 leading-relaxed text-zinc-300">

        {note.content}

      </p>

      {/* FOOTER */}
      <div className="flex items-center justify-between">

        <div className="rounded-full bg-white/5 px-4 py-2 text-xs text-zinc-300">

          {note.category}

        </div>

        <div className="flex items-center gap-2">

          <button
            onClick={() =>
              onEdit(note)
            }
            className="rounded-xl bg-indigo-500/10 p-3 text-indigo-400 transition-all duration-300 hover:bg-indigo-500 hover:text-white"
          >

            <Pencil size={18} />

          </button>

          <button
            onClick={() =>
              onDelete(note.id)
            }
            className="rounded-xl bg-red-500/10 p-3 text-red-400 transition-all duration-300 hover:bg-red-500 hover:text-white"
          >

            <Trash2 size={18} />

          </button>

        </div>

      </div>

    </div>
  );
}

export default NoteCard;