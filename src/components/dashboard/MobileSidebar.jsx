import {
  X,
} from "lucide-react";

import Sidebar from "./Sidebar";

function MobileSidebar({
  sidebarOpen,
  setSidebarOpen,
}) {

  if (!sidebarOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex lg:hidden">

      <div
        onClick={() =>
          setSidebarOpen(false)
        }
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      />

      <div className="relative z-10 flex w-[280px] flex-col bg-zinc-950">

        <div className="flex justify-end p-4">

          <button
            onClick={() =>
              setSidebarOpen(false)
            }
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800"
          >

            <X size={20} />

          </button>

        </div>

        <Sidebar />

      </div>

    </div>
  );
}

export default MobileSidebar;