import {
  StickyNote,
} from "lucide-react";

function EmptyNotes() {

  return (
    <div className="card flex flex-col items-center justify-center p-14 text-center">

      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-violet-500/10">

        <StickyNote
          size={36}
          className="text-violet-400"
        />

      </div>

      <h3 className="text-2xl font-bold">
        No Notes Created
      </h3>

      <p className="mt-3 max-w-md text-zinc-400">

        Capture ideas, workflows, and productivity insights
        in your intelligent workspace.

      </p>

    </div>
  );
}

export default EmptyNotes;