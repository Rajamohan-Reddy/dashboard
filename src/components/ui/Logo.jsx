import { Layers3 } from "lucide-react";

function Logo() {

  return (
    <div className="flex items-center gap-3">

      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600">

        <Layers3 size={22} />

      </div>

      <div>

        <h1 className="text-lg font-bold">
          Productivity
        </h1>

        <p className="text-xs text-zinc-400">
          Dashboard
        </p>

      </div>

    </div>
  );
}

export default Logo;