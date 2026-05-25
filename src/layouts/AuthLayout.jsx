import { Outlet } from "react-router-dom";

function AuthLayout() {

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-zinc-950 px-4">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.25),transparent_40%)]" />

      <div className="absolute left-[-100px] top-[-100px] h-[300px] w-[300px] rounded-full bg-indigo-500/20 blur-3xl" />

      <div className="absolute bottom-[-100px] right-[-100px] h-[300px] w-[300px] rounded-full bg-cyan-500/20 blur-3xl" />

      <div className="relative z-10 w-full max-w-md">
        <Outlet />
      </div>

    </div>
  );
}

export default AuthLayout;