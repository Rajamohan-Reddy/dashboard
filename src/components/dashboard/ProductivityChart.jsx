import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  Tooltip,
  XAxis,
} from "recharts";

const data = [
  {
    day: "Mon",
    tasks: 3,
  },

  {
    day: "Tue",
    tasks: 5,
  },

  {
    day: "Wed",
    tasks: 4,
  },

  {
    day: "Thu",
    tasks: 7,
  },

  {
    day: "Fri",
    tasks: 6,
  },

  {
    day: "Sat",
    tasks: 9,
  },

  {
    day: "Sun",
    tasks: 8,
  },
];

function ProductivityChart() {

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

      {/* HEADER */}
      <div className="mb-6">

        <h2 className="text-xl font-bold">
          Productivity Overview
        </h2>

        <p className="mt-1 text-sm text-zinc-400">
          Weekly task performance
        </p>

      </div>

      {/* CHART */}
      <div className="h-[320px]">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <AreaChart
            data={data}
          >

            <defs>

              <linearGradient
                id="gradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >

                <stop
                  offset="5%"
                  stopColor="#8b5cf6"
                  stopOpacity={0.7}
                />

                <stop
                  offset="95%"
                  stopColor="#8b5cf6"
                  stopOpacity={0}
                />

              </linearGradient>

            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#27272a"
            />

            <XAxis
              dataKey="day"
              stroke="#71717a"
            />

            <Tooltip
              contentStyle={{
                background:
                  "#18181b",

                border:
                  "1px solid #27272a",

                borderRadius:
                  "16px",
              }}
            />

            <Area
              type="monotone"
              dataKey="tasks"
              stroke="#8b5cf6"
              strokeWidth={3}
              fill="url(#gradient)"
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default ProductivityChart;