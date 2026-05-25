import useLocalStorage from "../../hooks/useLocalStorage";

import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameMonth,
  isSameDay,
  isBefore,
  parseISO,
} from "date-fns";

import {
  CalendarDays,
  Clock3,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

function CalendarPage() {

  const [tasks] =
    useLocalStorage(
      "tasks",
      []
    );

  const currentDate =
    new Date();

  const priorityStyles = {

    High: `
      border-red-500/20
      bg-red-500/10
      text-red-200
    `,

    Medium: `
      border-yellow-500/20
      bg-yellow-500/10
      text-yellow-200
    `,

    Low: `
      border-emerald-500/20
      bg-emerald-500/10
      text-emerald-200
    `,
  };

  const sortedTasks =
    [...tasks].sort(
      (a, b) =>
        new Date(a.dueDate) -
        new Date(b.dueDate)
    );

  const monthStart =
    startOfMonth(currentDate);

  const monthEnd =
    endOfMonth(monthStart);

  const startDate =
    startOfWeek(monthStart);

  const endDate =
    endOfWeek(monthEnd);

  const rows = [];

  let days = [];

  let day = startDate;

  while (day <= endDate) {

    for (
      let i = 0;
      i < 7;
      i++
    ) {

      const cloneDay =
        day;

      const dayTasks =
        tasks.filter((task) => {

          if (!task.dueDate)
            return false;

          return isSameDay(
            parseISO(task.dueDate),
            cloneDay
          );
        });

      days.push(

        <div
          key={day}
          className={`
            relative min-h-[92px]
            overflow-hidden
            rounded-2xl
            border
            p-2.5
            transition-all duration-200
            hover:border-violet-400/30
            hover:bg-white/[0.06]

            ${
              isSameMonth(
                day,
                monthStart
              )
                ? `
                  border-white/10
                  bg-[#141414]
                `
                : `
                  border-white/[0.03]
                  bg-white/[0.015]
                  opacity-40
                `
            }

            ${
              isSameDay(
                day,
                new Date()
              )
                ? `
                  border-violet-500/40
                  bg-violet-500/[0.08]
                  shadow-lg
                  shadow-violet-500/10
                `
                : ""
            }
          `}
        >

          {/* DATE */}
          <div className="flex items-center justify-between">

            <span
              className={`
                text-[11px]
                font-semibold

                ${
                  isSameDay(
                    day,
                    new Date()
                  )
                    ? `
                      flex h-7 w-7
                      items-center justify-center
                      rounded-full
                      bg-gradient-to-r
                      from-violet-500
                      to-fuchsia-500
                      text-white
                    `
                    : "text-zinc-300"
                }
              `}
            >

              {format(
                day,
                "d"
              )}

            </span>

            {dayTasks.length > 0 && (

              <div className="flex gap-1">

                {dayTasks
                  .slice(0, 3)
                  .map(
                    (_, index) => (

                      <span
                        key={index}
                        className="
                          h-1.5 w-1.5 rounded-full
                          bg-violet-400
                        "
                      />

                    )
                  )}

              </div>
            )}

          </div>

          {/* EVENTS */}
          <div className="mt-2 space-y-1.5">

            {dayTasks
              .slice(0, 1)
              .map((task) => {

                const isCompleted =
                  task.status ===
                  "Completed";

                const isOverdue =
                  isBefore(
                    parseISO(task.dueDate),
                    new Date()
                  ) && !isCompleted;

                return (

                  <div
                    key={task.id}
                    className={`
                      rounded-xl
                      border
                      px-2 py-1.5
                      transition-all duration-200

                      ${
                        priorityStyles[
                          task.priority
                        ]
                      }

                      ${
                        isCompleted
                          ? `
                            opacity-50
                            line-through
                          `
                          : ""
                      }

                      ${
                        isOverdue
                          ? `
                            ring-1
                            ring-red-500/30
                          `
                          : ""
                      }
                    `}
                  >

                    <div className="flex items-start justify-between gap-1">

                      <p
                        className="
                          truncate
                          text-[10px]
                          font-medium
                        "
                      >

                        {task.title}

                      </p>

                      <Clock3
                        size={10}
                        className="shrink-0 opacity-70"
                      />

                    </div>

                  </div>
                );
              })}

            {dayTasks.length > 1 && (

              <div
                className="
                  rounded-lg
                  bg-white/[0.04]
                  px-2 py-1
                  text-center
                  text-[10px]
                  text-zinc-400
                "
              >

                +{dayTasks.length - 1}

              </div>
            )}

          </div>

        </div>
      );

      day = addDays(day, 1);
    }

    rows.push(

      <div
        key={day}
        className="
          grid grid-cols-7 gap-2
        "
      >

        {days}

      </div>
    );

    days = [];
  }

  return (
    <div className="space-y-6">

      {/* HERO */}
      <div
        className="
          overflow-hidden
          rounded-[28px]
          border border-white/10
          bg-gradient-to-br
          from-violet-500/15
          via-fuchsia-500/5
          to-indigo-500/10
          p-6
          backdrop-blur-xl
        "
      >

        <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">

          {/* LEFT */}
          <div>

            <div className="flex items-center gap-4">

              <div
                className="
                  flex h-12 w-12
                  items-center justify-center
                  rounded-2xl
                  bg-violet-500/15
                "
              >

                <CalendarDays
                  className="text-violet-300"
                  size={24}
                />

              </div>

              <div>

                <p
                  className="
                    text-[11px]
                    uppercase
                    tracking-[0.25em]
                    text-violet-300
                  "
                >

                  Productivity Planner

                </p>

                <h1
                  className="
                    mt-1
                    bg-gradient-to-r
                    from-white
                    to-violet-300
                    bg-clip-text
                    text-3xl
                    font-black
                    tracking-tight
                    text-transparent
                  "
                >

                  Calendar Overview

                </h1>

              </div>

            </div>

            <p
              className="
                mt-4
                max-w-2xl
                text-sm
                text-zinc-400
              "
            >

              Track schedules, deadlines,
              and priorities with a compact
              productivity calendar.

            </p>

          </div>

          {/* RIGHT STATS */}
          <div className="grid gap-3 sm:grid-cols-2">

            <div
              className="
                rounded-2xl
                border border-white/10
                bg-white/[0.04]
                p-4
              "
            >

              <CheckCircle2
                className="text-emerald-400"
                size={22}
              />

              <h2 className="mt-3 text-3xl font-black">

                {
                  tasks.filter(
                    (task) =>
                      task.status === "Completed"
                  ).length
                }

              </h2>

              <p className="mt-1 text-xs text-zinc-400">

                Tasks Completed

              </p>

            </div>

            <div
              className="
                rounded-2xl
                border border-white/10
                bg-white/[0.04]
                p-4
              "
            >

              <Sparkles
                className="text-violet-400"
                size={22}
              />

              <h2 className="mt-3 text-3xl font-black">

                92%

              </h2>

              <p className="mt-1 text-xs text-zinc-400">

                Productivity Score

              </p>

            </div>

          </div>

        </div>

      </div>

      {/* MONTH HEADER */}
      <div className="flex items-center justify-between">

        <h2
          className="
            text-xl
            font-bold
            tracking-tight
          "
        >

          {format(
            currentDate,
            "MMMM yyyy"
          )}

        </h2>

        <div
          className="
            rounded-xl
            border border-white/10
            bg-white/[0.04]
            px-3 py-2
            text-xs text-zinc-300
          "
        >

          {tasks.length} Tasks

        </div>

      </div>

      {/* WEEK LABELS */}
      <div className="grid grid-cols-7 gap-2">

        {[
          "Sun",
          "Mon",
          "Tue",
          "Wed",
          "Thu",
          "Fri",
          "Sat",
        ].map((day) => (

          <div
            key={day}
            className="
              text-center
              text-[11px]
              font-semibold
              uppercase
              tracking-wide
              text-zinc-500
            "
          >

            {day}

          </div>
        ))}

      </div>

      {/* CALENDAR */}
      <div
        className="
          space-y-2
          rounded-3xl
          border border-white/10
          bg-[#101010]
          p-3
          shadow-2xl
          shadow-black/30
        "
      >

        {rows}

      </div>

      {/* UPCOMING */}
      <div
        className="
          rounded-3xl
          border border-white/10
          bg-white/[0.04]
          p-5
          backdrop-blur-xl
        "
      >

        <div className="flex items-center justify-between">

          <h2 className="text-lg font-bold">

            Upcoming Schedule

          </h2>

          <div
            className="
              rounded-full
              bg-violet-500/10
              px-3 py-1
              text-[11px]
              font-medium
              text-violet-300
            "
          >

            {sortedTasks.length} Tasks

          </div>

        </div>

        <div className="mt-5 space-y-3">

          {sortedTasks.map((task) => {

            const isCompleted =
              task.status ===
              "Completed";

            const isOverdue =
              task.dueDate &&
              isBefore(
                parseISO(task.dueDate),
                new Date()
              ) &&
              !isCompleted;

            return (

              <div
                key={task.id}
                className={`
                  flex items-center justify-between
                  rounded-2xl
                  border
                  bg-white/[0.03]
                  p-4
                  transition-all duration-200
                  hover:bg-white/[0.05]

                  ${
                    isOverdue
                      ? `
                        border-red-500/30
                      `
                      : `
                        border-white/10
                      `
                  }
                `}
              >

                <div className="min-w-0">

                  <h3
                    className="
                      truncate
                      text-sm
                      font-semibold
                    "
                  >

                    {task.title}

                  </h3>

                  <p
                    className="
                      mt-1
                      text-xs
                      text-zinc-400
                    "
                  >

                    {task.dueDate
                      ? format(
                          parseISO(task.dueDate),
                          "PPP"
                        )
                      : "No due date"}

                  </p>

                </div>

                <div
                  className="
                    rounded-full
                    bg-violet-500/15
                    px-3 py-1.5
                    text-[11px]
                    font-medium
                    text-violet-300
                  "
                >

                  {isCompleted
                    ? "Completed"
                    : isOverdue
                    ? "Overdue"
                    : task.priority}

                </div>

              </div>
            );
          })}

        </div>

      </div>

    </div>
  );
}

export default CalendarPage;