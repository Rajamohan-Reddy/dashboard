import {
  ClipboardList,
} from "lucide-react";

function EmptyTasks() {

  return (
    <div className="card flex flex-col items-center justify-center p-14 text-center">

      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-indigo-500/10">

        <ClipboardList
          size={36}
          className="text-indigo-400"
        />

      </div>

      <h3 className="text-2xl font-bold">
        No Tasks Yet
      </h3>

      <p className="mt-3 max-w-md text-zinc-400">

        Start building your productivity workflow
        by creating your first task.

      </p>

    </div>
  );
}

export default EmptyTasks;