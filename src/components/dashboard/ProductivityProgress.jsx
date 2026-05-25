function ProductivityProgress() {

  const progress = 78;

  return (
    <div className="card p-6">

      <div className="mb-8 flex items-center justify-between">

        <div>

          <h3 className="text-xl font-semibold">
            Productivity Score
          </h3>

          <p className="mt-2 text-sm text-zinc-400">
            Weekly productivity performance
          </p>

        </div>

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 text-xl font-bold text-indigo-400">

          {progress}%

        </div>

      </div>

      {/* PROGRESS */}
      <div className="mb-6 h-4 overflow-hidden rounded-full bg-white/5">

        <div
          style={{
            width: `${progress}%`,
          }}
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-700"
        />

      </div>

      {/* STATS */}
      <div className="grid grid-cols-3 gap-4">

        <div className="rounded-2xl bg-white/5 p-4">

          <h4 className="text-2xl font-bold">
            24
          </h4>

          <p className="mt-1 text-xs text-zinc-400">
            Deep Work Hours
          </p>

        </div>

        <div className="rounded-2xl bg-white/5 p-4">

          <h4 className="text-2xl font-bold">
            18
          </h4>

          <p className="mt-1 text-xs text-zinc-400">
            Tasks Finished
          </p>

        </div>

        <div className="rounded-2xl bg-white/5 p-4">

          <h4 className="text-2xl font-bold">
            9
          </h4>

          <p className="mt-1 text-xs text-zinc-400">
            Notes Created
          </p>

        </div>

      </div>

    </div>
  );
}

export default ProductivityProgress;