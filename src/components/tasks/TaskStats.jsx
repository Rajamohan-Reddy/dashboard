function TaskStats({
  tasks,
}) {

  const completed =
    tasks.filter(
      (task) => task.completed
    ).length;

  const pending =
    tasks.length - completed;

  const highPriority =
    tasks.filter(
      (task) =>
        task.priority === "High"
    ).length;

  return (
    <div className="grid gap-5 md:grid-cols-3">

      {/* COMPLETED */}
      <div className="card bg-gradient-to-br from-emerald-500 to-emerald-700 p-6 text-white">

        <p className="text-sm text-white/80">
          Completed Tasks
        </p>

        <h2 className="mt-3 text-4xl font-black">
          {completed}
        </h2>

      </div>

      {/* PENDING */}
      <div className="card bg-gradient-to-br from-orange-500 to-red-600 p-6 text-white">

        <p className="text-sm text-white/80">
          Pending Tasks
        </p>

        <h2 className="mt-3 text-4xl font-black">
          {pending}
        </h2>

      </div>

      {/* PRIORITY */}
      <div className="card bg-gradient-to-br from-violet-600 to-fuchsia-700 p-6 text-white">

        <p className="text-sm text-white/80">
          High Priority
        </p>

        <h2 className="mt-3 text-4xl font-black">
          {highPriority}
        </h2>

      </div>

    </div>
  );
}

export default TaskStats;