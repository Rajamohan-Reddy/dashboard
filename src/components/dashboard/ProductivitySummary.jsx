function ProductivitySummary() {

  return (
    <div className="card p-6">

      <h2 className="mb-6 text-xl font-semibold">
        Productivity Summary
      </h2>

      <div className="space-y-5">

        <div>

          <div className="mb-2 flex justify-between text-sm">

            <span>Task Completion</span>

            <span>82%</span>

          </div>

          <div className="h-3 overflow-hidden rounded-full bg-zinc-800">

            <div className="h-full w-[82%] rounded-full bg-indigo-500" />

          </div>

        </div>

        <div>

          <div className="mb-2 flex justify-between text-sm">

            <span>Focus Hours</span>

            <span>68%</span>

          </div>

          <div className="h-3 overflow-hidden rounded-full bg-zinc-800">

            <div className="h-full w-[68%] rounded-full bg-cyan-500" />

          </div>

        </div>

        <div>

          <div className="mb-2 flex justify-between text-sm">

            <span>Goals Achieved</span>

            <span>91%</span>

          </div>

          <div className="h-3 overflow-hidden rounded-full bg-zinc-800">

            <div className="h-full w-[91%] rounded-full bg-emerald-500" />

          </div>

        </div>

      </div>

    </div>
  );
}

export default ProductivitySummary;