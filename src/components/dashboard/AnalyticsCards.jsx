import {
  CheckCircle2,
  Clock3,
  Brain,
  StickyNote,
} from "lucide-react";

const analytics = [
  {
    title:
      "Tasks Completed",

    value: "128",

    icon:
      CheckCircle2,

    gradient:
      "from-emerald-500/20 to-emerald-500/5",

    iconColor:
      "text-emerald-400",
  },

  {
    title:
      "Focus Hours",

    value: "42h",

    icon:
      Clock3,

    gradient:
      "from-sky-500/20 to-sky-500/5",

    iconColor:
      "text-sky-400",
  },

  {
    title:
      "AI Requests",

    value: "89",

    icon:
      Brain,

    gradient:
      "from-violet-500/20 to-violet-500/5",

    iconColor:
      "text-violet-400",
  },

  {
    title:
      "Notes Created",

    value: "54",

    icon:
      StickyNote,

    gradient:
      "from-orange-500/20 to-orange-500/5",

    iconColor:
      "text-orange-400",
  },
];

function AnalyticsCards() {

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      {analytics.map(
        (item) => {

          const Icon =
            item.icon;

          return (
            <div
              key={item.title}
              className={`
                rounded-3xl
                border border-white/10
                bg-gradient-to-br
                ${item.gradient}
                p-6
                backdrop-blur-xl
                transition-all duration-300
                hover:-translate-y-1
              `}
            >

              {/* TOP */}
              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-zinc-400">

                    {item.title}

                  </p>

                  <h2 className="mt-3 text-4xl font-black">

                    {item.value}

                  </h2>

                </div>

                <div
                  className="
                    flex h-14 w-14
                    items-center justify-center
                    rounded-2xl
                    bg-white/5
                  "
                >

                  <Icon
                    className={
                      item.iconColor
                    }
                    size={28}
                  />

                </div>

              </div>

            </div>
          );
        }
      )}

    </div>
  );
}

export default AnalyticsCards;