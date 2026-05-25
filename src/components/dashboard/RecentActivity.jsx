import {
  CheckCircle2,
  FileText,
  Sparkles,
} from "lucide-react";

const activities = [
  {
    id: 1,
    title: "Completed dashboard redesign",
    time: "2 mins ago",
    icon: CheckCircle2,
    color: "text-emerald-400",
  },

  {
    id: 2,
    title: "Created AI workflow notes",
    time: "18 mins ago",
    icon: FileText,
    color: "text-indigo-400",
  },

  {
    id: 3,
    title: "Generated AI productivity prompt",
    time: "1 hour ago",
    icon: Sparkles,
    color: "text-violet-400",
  },
];

function RecentActivity() {

  return (
    <div className="card p-6">

      <div className="mb-6">

        <h3 className="text-xl font-semibold">
          Recent Activity
        </h3>

        <p className="mt-2 text-sm text-zinc-400">
          Latest productivity updates
        </p>

      </div>

      <div className="space-y-5">

        {activities.map((item) => {

          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="flex items-start gap-4 rounded-2xl bg-white/5 p-4 transition-all duration-300 hover:bg-white/10"
            >

              <div className={`mt-1 ${item.color}`}>

                <Icon size={20} />

              </div>

              <div>

                <h4 className="font-medium">
                  {item.title}
                </h4>

                <p className="mt-1 text-sm text-zinc-400">
                  {item.time}
                </p>

              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
}

export default RecentActivity;