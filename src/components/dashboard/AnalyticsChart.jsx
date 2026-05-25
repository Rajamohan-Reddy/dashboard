import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
} from "recharts";

const data = [
  {
    day: "Mon",
    productivity: 40,
  },

  {
    day: "Tue",
    productivity: 68,
  },

  {
    day: "Wed",
    productivity: 52,
  },

  {
    day: "Thu",
    productivity: 91,
  },

  {
    day: "Fri",
    productivity: 74,
  },

  {
    day: "Sat",
    productivity: 88,
  },

  {
    day: "Sun",
    productivity: 95,
  },
];

function AnalyticsChart() {

  return (
    <div className="card p-6">

      {/* HEADER */}
      <div className="mb-8 flex items-center justify-between">

        <div>

          <h3 className="text-xl font-semibold">
            Productivity Analytics
          </h3>

          <p className="mt-2 text-sm text-zinc-400">
            Weekly focus & performance insights
          </p>

        </div>

        <div className="rounded-2xl bg-indigo-500/10 px-4 py-2 text-sm font-medium text-indigo-400">

          +18.2%

        </div>

      </div>

      {/* CHART */}
      <div className="h-[320px]">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <AreaChart data={data}>

            <defs>

              <linearGradient
                id="colorGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >

                <stop
                  offset="0%"
                  stopColor="#6366f1"
                  stopOpacity={0.7}
                />

                <stop
                  offset="100%"
                  stopColor="#8b5cf6"
                  stopOpacity={0}
                />

              </linearGradient>

            </defs>

            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tick={{
                fill: "#a1a1aa",
                fontSize: 12,
              }}
            />

            <Tooltip
              contentStyle={{
                background: "#18181b",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "16px",
                color: "#fff",
              }}
            />

            <Area
              type="monotone"
              dataKey="productivity"
              stroke="#8b5cf6"
              strokeWidth={4}
              fill="url(#colorGradient)"
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default AnalyticsChart;