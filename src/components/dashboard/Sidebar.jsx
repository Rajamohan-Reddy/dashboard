import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

import Logo from "../ui/Logo";

import { navigationLinks } from "../../utils/navigation";
import { getAuthUser } from "../../services/authService";

function Sidebar() {
  const [user, setUser] = useState(getAuthUser());

  useEffect(() => {
    const handleAuthChanged = (event) => {
      setUser(event.detail);
    };

    window.addEventListener(
      "authChanged",
      handleAuthChanged
    );

    return () => {
      window.removeEventListener(
        "authChanged",
        handleAuthChanged
      );
    };
  }, []);

  return (
    <aside className="hidden w-[290px] flex-col border-r border-white/10 bg-black/30 backdrop-blur-2xl lg:flex">

      {/* LOGO */}
      <div className="sticky top-0 z-20 border-b border-white/10 bg-black/20 p-6 backdrop-blur-xl">

        <Logo />

      </div>

      {/* NAVIGATION */}
      <nav className="flex-1 space-y-2 p-4">

        {navigationLinks.map((item) => {

          const Icon = item.icon;

          return (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) =>
                `
                group relative flex items-center gap-4 overflow-hidden rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-300

                ${
                  isActive
                    ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/20"
                    : "text-zinc-400 hover:bg-white/5 hover:text-white"
                }
                `
              }
            >

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 transition-all duration-300 group-hover:bg-white/10">

                <Icon size={20} />

              </div>

              <span>
                {item.title}
              </span>

            </NavLink>
          );
        })}

      </nav>

      {/* FOOTER */}
      <div className="border-t border-white/10 p-4">

        <NavLink
          to="/dashboard/settings"
          className="card flex items-center gap-3 p-4 transition hover:bg-white/5"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 font-bold text-white">

            {user?.name?.[0] ?? "R"}

          </div>

          <div>

            <h4 className="text-sm font-semibold">
              {user?.name ?? "Raja"}
            </h4>

            <p className="text-xs text-zinc-400">
              Pro Member
            </p>

          </div>

        </NavLink>

      </div>

    </aside>
  );
}

export default Sidebar;