import {
  CheckCircle2,
  Circle,
  Pencil,
  Trash2,
  Calendar,
} from "lucide-react";

function TaskCard({
  task,
  onDelete,
  onToggle,
  onEdit,
}) {

  const priorityColors = {
    Low: "bg-emerald-500/10 text-emerald-400",
    Medium: "bg-yellow-500/10 text-yellow-400",
    High: "bg-red-500/10 text-red-400",
  };

  return (
    <div
      className={`
        card p-6 transition-all duration-300
        hover:-translate-y-1

        ${
          task.completed
            ? "opacity-70"
            : ""
        }
      `}
    >

      {/* TOP */}
      <div className="mb-5 flex items-start justify-between gap-4">

        <div className="flex items-start gap-4">

          <button
            onClick={() =>
              onToggle(task.id)
            }
            className="mt-1"
          >

            {task.completed ? (

              <CheckCircle2
                className="text-emerald-400"
              />

            ) : (

              <Circle
                className="text-zinc-500"
              />
            )}

          </button>

          <div>

            <h3
              className={`
                text-lg font-semibold transition-all

                ${
                  task.completed
                    ? "line-through text-zinc-500"
                    : ""
                }
              `}
            >

              {task.title}

            </h3>

            <p className="mt-2 text-sm leading-relaxed text-zinc-400">

              {task.description}

            </p>

          </div>

        </div>

        {/* ACTIONS */}
        <div className="flex items-center gap-2">

          <button
            onClick={() =>
              onEdit(task)
            }
            className="rounded-xl bg-indigo-500/10 p-3 text-indigo-400 transition-all duration-300 hover:bg-indigo-500 hover:text-white"
          >

            <Pencil size={18} />

          </button>

          <button
            onClick={() =>
              onDelete(task.id)
            }
            className="rounded-xl bg-red-500/10 p-3 text-red-400 transition-all duration-300 hover:bg-red-500 hover:text-white"
          >

            <Trash2 size={18} />

          </button>

        </div>

      </div>

      {/* FOOTER */}
      <div className="flex flex-wrap items-center justify-between gap-4">

        {/* PRIORITY */}
        <div
          className={`
            rounded-full px-4 py-2 text-xs font-medium
            ${priorityColors[task.priority]}
          `}
        >

          {task.priority} Priority

        </div>

        {/* DATE */}
        <div className="flex items-center gap-2 text-sm text-zinc-400">

          <Calendar size={16} />

          {task.date}

        </div>

      </div>

    </div>
  );
}

export default TaskCard;