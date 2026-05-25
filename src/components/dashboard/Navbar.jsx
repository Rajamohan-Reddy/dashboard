import {
  Bell,
  Menu,
  Search,
  UserCircle2,
} from "lucide-react";

import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import ThemeToggle from "../shared/ThemeToggle";
import {
  getAuthUser,
  logoutUser,
} from "../../services/authService";

function Navbar({
  setSidebarOpen,
}) {
  const navigate = useNavigate();
  const [user, setUser] = useState(getAuthUser());
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notificationSettings, setNotificationSettings] = useState({
    reminders: true,
    deadlines: true,
    reports: true,
  });
  const dropdownRef = useRef(null);

  const notifications = [
    {
      id: "reminder",
      title: "Task reminder",
      description:
        "Don’t forget the task due later today.",
      visible: notificationSettings.reminders,
    },
    {
      id: "deadline",
      title: "Deadline alert",
      description:
        "A project milestone is approaching.",
      visible: notificationSettings.deadlines,
    },
    {
      id: "productivity",
      title: "Productivity alert",
      description:
        "You hit your weekly focus goal.",
      visible: notificationSettings.reports,
    },
  ];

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

  useEffect(() => {
    const saved = localStorage.getItem(
      "dashboard-settings"
    );

    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.notifications) {
          setNotificationSettings(
            parsed.notifications
          );
        }
      } catch (error) {
        // ignore invalid settings
      }
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(
          event.target
        )
      ) {
        setNotificationsOpen(false);
      }
    };

    window.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      window.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  const handleLogout = () => {
    logoutUser();
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 flex h-[80px] items-center justify-between border-b border-zinc-800 bg-zinc-950/80 px-4 backdrop-blur-xl lg:px-6">

      <div className="flex items-center gap-4">

        <button
          onClick={() =>
            setSidebarOpen(true)
          }
          className="flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900 lg:hidden"
        >

          <Menu size={20} />

        </button>

        <div className="relative hidden w-full max-w-md md:block">

          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
          />

          <input
            type="text"
            placeholder="Search..."
            className="w-full rounded-2xl border border-zinc-800 bg-zinc-900 py-3 pl-12 pr-4 outline-none transition-all focus:border-indigo-500"
          />

        </div>

      </div>

      <div className="flex items-center gap-4">

        <ThemeToggle />

        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() =>
              setNotificationsOpen(
                (prev) => !prev
              )
            }
            className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900 transition hover:border-zinc-700"
          >
            <Bell size={20} />
            <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-red-500" />
          </button>

          {notificationsOpen && (
            <div className="absolute right-0 top-[calc(100%+0.75rem)] z-50 w-80 rounded-3xl border border-white/10 bg-zinc-950/95 p-4 shadow-2xl shadow-black/40 backdrop-blur-xl">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-white">
                    Notifications
                  </p>
                  <p className="text-xs text-zinc-400">
                    Recent activity and alerts
                  </p>
                </div>
                <span className="text-xs text-zinc-400">
                  {notifications.filter((item) => item.visible).length}
                </span>
              </div>

              <div className="space-y-3">
                {notifications.filter((item) => item.visible).length > 0 ? (
                  notifications
                    .filter((item) => item.visible)
                    .map((item) => (
                      <div
                        key={item.id}
                        className="rounded-3xl border border-white/10 bg-white/5 p-4"
                      >
                        <p className="text-sm font-semibold text-white">
                          {item.title}
                        </p>
                        <p className="mt-1 text-sm text-zinc-400">
                          {item.description}
                        </p>
                      </div>
                    ))
                ) : (
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-zinc-400">
                    Notifications are disabled in settings.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() =>
            navigate("/dashboard/settings")
          }
          className="flex items-center gap-3 rounded-2xl border border-zinc-800 bg-zinc-900 px-4 py-2 transition hover:border-zinc-700"
        >

          <UserCircle2 size={24} />

          <div className="hidden text-left md:block">

            <h4 className="text-sm font-medium">
              {user?.name || "Raja"}
            </h4>

            <p className="text-xs text-zinc-400">
              Software Engineer
            </p>

          </div>

        </button>

        <button
          type="button"
          onClick={handleLogout}
          className="rounded-2xl border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm text-zinc-300 transition hover:border-zinc-700 hover:bg-white/5"
        >
          Logout
        </button>

      </div>

    </header>
  );
}

export default Navbar;