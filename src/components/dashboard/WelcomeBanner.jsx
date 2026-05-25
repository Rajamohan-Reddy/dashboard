function WelcomeBanner() {

  return (
    <div className="relative overflow-hidden rounded-[32px] border border-indigo-500/20 bg-gradient-to-r from-indigo-600 to-violet-600 p-8">

      <div className="relative z-10">

        <p className="mb-2 text-sm text-indigo-100">
          Welcome Back 👋
        </p>

        <h1 className="mb-3 text-4xl font-bold">
          Your Productivity Hub
        </h1>

        <p className="max-w-xl text-indigo-100">
          Track tasks, organize notes,
          analyze performance, and boost
          productivity with your intelligent dashboard.
        </p>

      </div>

      <div className="absolute right-[-40px] top-[-40px] h-[180px] w-[180px] rounded-full bg-white/10 blur-3xl" />

    </div>
  );
}

export default WelcomeBanner;