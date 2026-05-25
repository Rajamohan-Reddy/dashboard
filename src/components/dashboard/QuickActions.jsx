import {
  Plus,
  Sparkles,
  StickyNote,
  CheckSquare,
} from "lucide-react";

function QuickActions() {

  const actions = [
    {
      id: 1,
      title: "New Task",
      icon: CheckSquare,
    },

    {
      id: 2,
      title: "Create Note",
      icon: StickyNote,
    },

    {
      id: 3,
      title: "AI Prompt",
      icon: Sparkles,
    },

    {
      id: 4,
      title: "Add Widget",
      icon: Plus,
    },
  ];

  return (
    <div className="card p-6">

      <div className="mb-6">

        <h3 className="text-xl font-semibold">
          Quick Actions
        </h3>

        <p className="mt-2 text-sm text-zinc-400">
          Access common productivity tools
        </p>

      </div>

      <div className="grid grid-cols-2 gap-4">

        {actions.map((item) => {

          const Icon = item.icon;

          return (
            <button
              key={item.id}
              className="group rounded-2xl bg-white/5 p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:bg-gradient-to-br hover:from-indigo-600 hover:to-violet-600"
            >

              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 transition-all duration-300 group-hover:bg-white/20">

                <Icon size={22} />

              </div>

              <h4 className="font-medium">
                {item.title}
              </h4>

            </button>
          );
        })}

      </div>

    </div>
  );
}

export default QuickActions;