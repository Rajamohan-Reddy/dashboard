import AnalyticsCards from "../../components/dashboard/AnalyticsCards";
import ProductivityChart from "../../components/dashboard/ProductivityChart";
import FocusTracker from "../../components/dashboard/FocusTracker";
import AnalyticsChart from "../../components/dashboard/AnalyticsChart";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

function AnalyticsPage() {
  const pieData = [
    { name: "Deep Work", value: 45 },
    { name: "Meetings", value: 25 },
    { name: "Breaks", value: 15 },
    { name: "Admin", value: 15 },
  ];

  const barData = [
    { day: "Mon", focus: 6, meetings: 2, tasks: 8 },
    { day: "Tue", focus: 5, meetings: 3, tasks: 7 },
    { day: "Wed", focus: 7, meetings: 1, tasks: 9 },
    { day: "Thu", focus: 4, meetings: 4, tasks: 6 },
    { day: "Fri", focus: 6, meetings: 2, tasks: 10 },
  ];

  const COLORS = ["#8b5cf6", "#22c55e", "#f59e0b", "#ef4444"];

  return (
    <div className="space-y-8">

      {/* HEADER (UNCHANGED) */}
      <div>
        <p className="text-sm uppercase tracking-[0.25em] text-violet-400">
          Analytics Dashboard
        </p>

        <h1 className="mt-4 bg-gradient-to-r from-white to-violet-300 bg-clip-text text-5xl font-black tracking-tight text-transparent">
          Productivity Analytics
        </h1>

        <p className="mt-4 max-w-2xl text-zinc-400">
          Monitor productivity metrics,
          analyze workflow performance,
          and track focus efficiency.
        </p>
      </div>

      {/* STATS (UNCHANGED COMPONENT) */}
      <AnalyticsCards />

      {/* MAIN GRID */}
      <div className="grid gap-6 xl:grid-cols-3">

        <div className="xl:col-span-2">
          <ProductivityChart />
        </div>

        <FocusTracker />
      </div>

      {/* SECONDARY CHART */}
      <AnalyticsChart />

      {/* ========================= */}
      {/* PREMIUM VISUAL CHART CARDS */}
      {/* ========================= */}
      <div className="grid gap-6 xl:grid-cols-2">

        {/* PIE CARD (PREMIUM) */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl shadow-xl shadow-black/20">

          {/* glow accent */}
          <div className="absolute -top-20 -left-20 h-40 w-40 rounded-full bg-violet-500/20 blur-3xl" />

          <div className="relative">
            <h2 className="text-lg font-bold text-white">
              Task Distribution
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Breakdown of daily productivity categories
            </p>

            <div className="h-[300px] mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>

                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={65}
                    outerRadius={95}
                    paddingAngle={5}
                  >
                    {pieData.map((_, index) => (
                      <Cell
                        key={index}
                        fill={COLORS[index % COLORS.length]}
                        stroke="rgba(255,255,255,0.08)"
                      />
                    ))}
                  </Pie>

                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f0f0f",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "12px",
                      color: "#fff",
                    }}
                  />

                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* BAR CARD (PREMIUM) */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl shadow-xl shadow-black/20">

          {/* glow accent */}
          <div className="absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-emerald-500/20 blur-3xl" />

          <div className="relative">
            <h2 className="text-lg font-bold text-white">
              Weekly Performance
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Focus vs meetings vs task output
            </p>

            <div className="h-[300px] mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} barGap={8}>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255,255,255,0.06)"
                  />

                  <XAxis dataKey="day" stroke="#aaa" />
                  <YAxis stroke="#aaa" />

                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f0f0f",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "12px",
                      color: "#fff",
                    }}
                  />

                  {/* PREMIUM COLOR SYSTEM */}
                  <Bar dataKey="focus" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="meetings" fill="#f59e0b" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="tasks" fill="#22c55e" radius={[8, 8, 0, 0]} />

                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

      </div>

      {/* PRODUCTIVITY SUMMARY (UNCHANGED) */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
          <p className="text-sm text-zinc-400">Weekly Efficiency</p>
          <h2 className="mt-3 text-4xl font-black text-emerald-400">
            91%
          </h2>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
          <p className="text-sm text-zinc-400">Average Focus Time</p>
          <h2 className="mt-3 text-4xl font-black text-sky-400">
            6.4h
          </h2>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
          <p className="text-sm text-zinc-400">AI Productivity Boost</p>
          <h2 className="mt-3 text-4xl font-black text-violet-400">
            +38%
          </h2>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
          <p className="text-sm text-zinc-400">Burnout Risk</p>
          <h2 className="mt-3 text-4xl font-black text-orange-400">
            Low
          </h2>
        </div>

      </div>

    </div>
  );
}

export default AnalyticsPage;