import {
  CheckCircle2,
  Clock3,
  FileText,
  BrainCircuit,
} from "lucide-react";

import StatCard from "../../components/dashboard/StatCard";

import ProductivityProgress from "../../components/dashboard/ProductivityProgress";

import RecentActivity from "../../components/dashboard/RecentActivity";

import QuickActions from "../../components/dashboard/QuickActions";

import AnalyticsChart from "../../components/dashboard/AnalyticsChart";
import { getAuthUser } from "../../services/authService";

function DashboardHome() {
  const user = getAuthUser();

  return (
    <div className="space-y-8">

      {/* HERO */}
      <div
        className="
          overflow-hidden
          rounded-[32px]
          border border-white/10
          bg-gradient-to-br
          from-violet-500/20
          via-fuchsia-500/10
          to-indigo-500/10
          p-8
          backdrop-blur-xl
        "
      >

        <div className="flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between">

          {/* LEFT */}
          <div>

            <p
              className="
                text-sm
                uppercase
                tracking-[0.25em]
                text-violet-300
              "
            >

              Productivity Workspace

            </p>

            <h1
              className="
                mt-5
                bg-gradient-to-r
                from-white
                via-violet-200
                to-fuchsia-300
                bg-clip-text
                text-5xl
                font-black
                tracking-tight
                text-transparent
              "
            >

              Welcome Back, {user?.name || "Raja"} 👋

            </h1>

            <p className="mt-5 max-w-2xl text-zinc-300">

              Manage tasks, organize notes,
              boost focus, and improve your
              workflow with AI-powered productivity tools.

            </p>

          </div>

          {/* RIGHT */}
          <div
            className="
              rounded-3xl
              border border-white/10
              bg-white/[0.05]
              p-6
              backdrop-blur-xl
            "
          >

            <p className="text-sm text-zinc-400">

              Today’s Focus Score

            </p>

            <h2 className="mt-3 text-5xl font-black text-violet-300">

              87%

            </h2>

            <div className="mt-5 h-3 rounded-full bg-white/10">

              <div
                className="
                  h-full w-[87%]
                  rounded-full
                  bg-gradient-to-r
                  from-violet-500
                  to-fuchsia-500
                "
              />

            </div>

          </div>

        </div>

      </div>

      {/* STATS */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Tasks Completed"
          value="148"
          growth="18"
          icon={CheckCircle2}
          color="bg-gradient-to-br from-indigo-600 to-indigo-800"
        />

        <StatCard
          title="Pending Tasks"
          value="32"
          growth="12"
          icon={Clock3}
          color="bg-gradient-to-br from-orange-500 to-red-600"
        />

        <StatCard
          title="Notes Created"
          value="87"
          growth="9"
          icon={FileText}
          color="bg-gradient-to-br from-emerald-500 to-emerald-700"
        />

        <StatCard
          title="AI Sessions"
          value="56"
          growth="21"
          icon={BrainCircuit}
          color="bg-gradient-to-br from-violet-600 to-fuchsia-700"
        />

      </div>

      {/* OVERVIEW GRID */}
      <div className="grid gap-6 xl:grid-cols-3">

        {/* MINI ANALYTICS */}
        <div className="xl:col-span-2">

          <AnalyticsChart />

        </div>

        {/* PRODUCTIVITY */}
        <ProductivityProgress />

      </div>

      {/* ACTIONS */}
      <div className="grid gap-6 xl:grid-cols-3">

        <div className="xl:col-span-2">

          <RecentActivity />

        </div>

        <QuickActions />

      </div>

    </div>
  );
}

export default DashboardHome;