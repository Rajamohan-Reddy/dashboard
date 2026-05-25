function StatCard({
  title,
  value,
  growth,
  icon: Icon,
  color,
}) {

  return (
    <div className={`card p-6 ${color}`}>

      <div className="mb-6 flex items-start justify-between">

        <div>

          <p className="mb-2 text-sm text-white/70">
            {title}
          </p>

          <h2 className="text-4xl font-bold tracking-tight">
            {value}
          </h2>

        </div>

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-xl">

          <Icon size={28} />

        </div>

      </div>

      <div className="flex items-center justify-between">

        <p className="text-sm font-medium text-emerald-300">
          +{growth}% this week
        </p>

        <div className="h-2 w-24 overflow-hidden rounded-full bg-white/10">

          <div className="h-full w-[70%] rounded-full bg-white/70" />

        </div>

      </div>

    </div>
  );
}

export default StatCard;