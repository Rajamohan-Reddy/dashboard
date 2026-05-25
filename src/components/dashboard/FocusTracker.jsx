const stats = [
  {
    label:
      "Deep Work",

    value: "78%",
  },

  {
    label:
      "Task Completion",

    value: "91%",
  },

  {
    label:
      "Weekly Consistency",

    value: "67%",
  },
];

function FocusTracker() {

  return (
    <div
      className="
        rounded-3xl
        border border-white/10
        bg-white/[0.04]
        p-6
        backdrop-blur-xl
      "
    >

      <h2 className="text-xl font-bold">
        Productivity Metrics
      </h2>

      <p className="mt-1 text-sm text-zinc-400">
        Personal performance insights
      </p>

      <div className="mt-8 space-y-6">

        {stats.map(
          (item) => (

            <div
              key={item.label}
            >

              <div className="mb-3 flex items-center justify-between">

                <span className="text-sm text-zinc-300">

                  {item.label}

                </span>

                <span className="text-sm font-semibold text-violet-400">

                  {item.value}

                </span>

              </div>

              <div className="h-3 rounded-full bg-white/5">

                <div
                  style={{
                    width:
                      item.value,
                  }}
                  className="
                    h-full rounded-full
                    bg-gradient-to-r
                    from-violet-500
                    to-fuchsia-500
                  "
                />

              </div>

            </div>
          )
        )}

      </div>

    </div>
  );
}

export default FocusTracker;