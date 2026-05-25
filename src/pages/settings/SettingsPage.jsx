import {
  User,
  Bell,
  Shield,
  Moon,
  Sun,
  Camera,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

import toast from "react-hot-toast";

import useLocalStorage from "../../hooks/useLocalStorage";
import { validateEmail } from "../../utils/validators";
import {
  getAuthUser,
  updateAccount,
  updateAuthUser,
} from "../../services/authService";

function SettingsPage() {
  const authUser = getAuthUser();

  const [settings, setSettings] =
    useLocalStorage(
      "dashboard-settings",
      {
        name: authUser?.name ?? "Raja",
        email: authUser?.email ?? "raja@example.com",
        bio: "",
        darkMode: true,

        notifications: {
          reminders: true,
          deadlines: true,
          reports: true,
        },
      }
    );

  const [passwords, setPasswords] =
    useState({
      password: "",
      confirmPassword: "",
    });

  const [profileErrors, setProfileErrors] =
    useState({});

  useEffect(() => {

    if (settings.darkMode) {

      document.documentElement.classList.add(
        "dark"
      );

      localStorage.setItem(
        "theme",
        "dark"
      );

    } else {

      document.documentElement.classList.remove(
        "dark"
      );

      localStorage.setItem(
        "theme",
        "light"
      );
    }

  }, [settings.darkMode]);

  // UPDATE PROFILE
  const updateProfile = (
    e
  ) => {

    setSettings({
      ...settings,
      [e.target.name]:
        e.target.value,
    });
  };

  const validateProfileForm = () => {
    const newErrors = {};

    if (!settings.name.trim()) {
      newErrors.name = "Full name is required.";
    }

    if (!settings.email) {
      newErrors.email = "Email is required.";
    } else if (!validateEmail(settings.email)) {
      newErrors.email = "Enter a valid email address.";
    }

    setProfileErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleProfileSave = () => {
    if (!validateProfileForm()) {
      toast.error("Fix profile form errors before saving.");
      return;
    }

    updateAccount({
      name: settings.name.trim(),
      email: settings.email,
    });

    updateAuthUser({
      name: settings.name.trim(),
      email: settings.email,
    });

    toast.success("Profile updated successfully");
  };

  // TOGGLE DARK MODE
  const toggleTheme = () => {

    setSettings({
      ...settings,
      darkMode:
        !settings.darkMode,
    });

    toast.success(
      "Theme updated"
    );
  };

  // TOGGLE NOTIFICATIONS
  const toggleNotification = (
    key
  ) => {
    setSettings({
      ...settings,
      notifications: {
        ...settings.notifications,
        [key]:
          !settings.notifications[
            key
          ],
      },
    });
  };

  const notificationPreviewText = {
    reminders:
      "Task reminder: You have an upcoming task due soon.",
    deadlines:
      "Deadline alert: A due date is approaching. Stay focused.",
    reports:
      "Productivity alert: Your weekly productivity summary is ready.",
  };

  const sendNotification = (key) => {
    if (!settings.notifications[key]) {
      toast.error(
        `Enable ${
          key === "reminders"
            ? "Task reminders"
            : key === "deadlines"
            ? "Deadlines"
            : "Productivity alerts"
        } to preview it.`
      );
      return;
    }

    toast(
      notificationPreviewText[key],
      {
        icon: "🔔",
      }
    );
  };

  // PASSWORD INPUTS
  const handlePasswordChange = (
    e
  ) => {

    setPasswords({
      ...passwords,
      [e.target.name]:
        e.target.value,
    });
  };

  // SAVE SECURITY
  const updateSecurity = () => {
    if (!passwords.password) {
      toast.error("Enter a new password.");
      return;
    }

    if (
      passwords.password !==
      passwords.confirmPassword
    ) {

      toast.error(
        "Passwords do not match"
      );

      return;
    }

    updateAccount({
      password: passwords.password,
    });

    toast.success(
      "Security settings updated"
    );

    setPasswords({
      password: "",
      confirmPassword: "",
    });
  };

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <div>

        <h1 className="text-4xl font-black">

          Settings

        </h1>

        <p className="mt-2 text-zinc-400">

          Manage your productivity workspace preferences.

        </p>

      </div>

      {/* PROFILE */}
      <div
        className="
          rounded-3xl
          border border-white/10
          bg-white/[0.04]
          p-8
          backdrop-blur-xl
        "
      >

        <div className="flex items-center gap-3">

          <User
            className="text-violet-400"
            size={24}
          />

          <h2 className="text-2xl font-bold">

            Profile Settings

          </h2>

        </div>

        <div className="mt-8 flex flex-col gap-8 lg:flex-row">

          {/* AVATAR */}
          <div
            className="
              relative
              flex h-28 w-28
              items-center justify-center
              rounded-3xl
              bg-gradient-to-br
              from-violet-500
              to-fuchsia-500
              text-4xl font-black
            "
          >

            {settings.name[0]}

            <button
              className="
                absolute bottom-0 right-0
                flex h-10 w-10
                items-center justify-center
                rounded-full
                bg-black
              "
            >

              <Camera size={18} />

            </button>

          </div>

          {/* FORM */}
          <div className="grid flex-1 gap-5 md:grid-cols-2">

            <div>
              <input
                type="text"
                name="name"
                value={settings.name}
                onChange={updateProfile}
                placeholder="Full Name"
                className="
                  rounded-2xl
                  border border-white/10
                  bg-white/[0.05]
                  px-5 py-4
                  outline-none
                "
              />

              {profileErrors.name && (
                <p className="mt-2 text-sm text-red-400">
                  {profileErrors.name}
                </p>
              )}
            </div>

            <div>
              <input
                type="email"
                name="email"
                value={settings.email}
                onChange={updateProfile}
                placeholder="Email Address"
                className="
                  rounded-2xl
                  border border-white/10
                  bg-white/[0.05]
                  px-5 py-4
                  outline-none
                "
              />

              {profileErrors.email && (
                <p className="mt-2 text-sm text-red-400">
                  {profileErrors.email}
                </p>
              )}
            </div>

            <textarea
              rows={4}
              name="bio"
              value={settings.bio}
              onChange={updateProfile}
              placeholder="Short Bio"
              className="
                rounded-2xl
                border border-white/10
                bg-white/[0.05]
                px-5 py-4
                outline-none
                md:col-span-2
              "
            />

            <button
              type="button"
              onClick={handleProfileSave}
              className="mt-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.02]"
            >
              Save Profile
            </button>
          </div>

        </div>

      </div>

      {/* APPEARANCE */}
      <div
        className="
          rounded-3xl
          border border-white/10
          bg-white/[0.04]
          p-8
        "
      >

        <div className="flex items-center gap-3">

          {settings.darkMode ? (

            <Moon
              className="text-violet-400"
              size={24}
            />

          ) : (

            <Sun
              className="text-yellow-400"
              size={24}
            />
          )}

          <h2 className="text-2xl font-bold">

            Appearance

          </h2>

        </div>

        <div
          className="
            mt-6
            flex items-center justify-between
            rounded-2xl
            border border-white/10
            bg-white/[0.03]
            p-5
          "
        >

          <div>

            <h3 className="font-semibold">

              Dark Mode

            </h3>

            <p className="mt-1 text-sm text-zinc-400">

              Switch between dark and light themes.

            </p>

          </div>

          <button
            onClick={toggleTheme}
            className={`
              relative h-8 w-16
              rounded-full
              transition-all duration-300

              ${
                settings.darkMode
                  ? `
                    bg-violet-500
                  `
                  : `
                    bg-zinc-700
                  `
              }
            `}
          >

            <div
              className={`
                absolute top-1
                h-6 w-6
                rounded-full
                bg-white
                transition-all duration-300

                ${
                  settings.darkMode
                    ? "left-9"
                    : "left-1"
                }
              `}
            />

          </button>

        </div>

      </div>

      {/* NOTIFICATIONS */}
      <div
        className="
          rounded-3xl
          border border-white/10
          bg-white/[0.04]
          p-8
        "
      >

        <div className="flex items-center gap-3">

          <Bell
            className="text-emerald-400"
            size={24}
          />

          <h2 className="text-2xl font-bold">

            Notifications

          </h2>

        </div>

        <div className="mt-6 space-y-4">

          {[
            {
              label:
                "Task reminders",
              key: "reminders",
            },

            {
              label:
                "Deadline alerts",
              key: "deadlines",
            },

            {
              label:
                "Productivity alerts",
              key: "reports",
            },
          ].map((item) => (

            <div
              key={item.key}
              className="
                rounded-3xl
                border border-white/10
                bg-white/[0.03]
                p-5
                shadow-sm
              "
            >

              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                <div>
                  <h3 className="font-semibold">
                    {item.label}
                  </h3>

                  <p className="mt-2 text-sm text-zinc-400">
                    {item.key === "reminders"
                      ? "Get notified before scheduled tasks."
                      : item.key === "deadlines"
                      ? "Receive alerts when deadlines approach."
                      : "See productivity alert previews and summaries."}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => sendNotification(item.key)}
                    className="rounded-2xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
                  >
                    Preview
                  </button>

                  <label className="flex items-center gap-2 text-sm text-zinc-300">
                    <input
                      type="checkbox"
                      checked={
                        settings.notifications[
                          item.key
                        ]
                      }
                      onChange={() =>
                        toggleNotification(
                          item.key
                        )
                      }
                      className="h-5 w-5 accent-violet-500"
                    />
                    Enabled
                  </label>
                </div>
              </div>

            </div>
          ))}

        </div>

      </div>

      {/* SECURITY */}
      <div
        className="
          rounded-3xl
          border border-white/10
          bg-white/[0.04]
          p-8
        "
      >

        <div className="flex items-center gap-3">

          <Shield
            className="text-red-400"
            size={24}
          />

          <h2 className="text-2xl font-bold">

            Security

          </h2>

        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">

          <input
            type="password"
            name="password"
            value={passwords.password}
            onChange={
              handlePasswordChange
            }
            placeholder="New Password"
            className="
              rounded-2xl
              border border-white/10
              bg-white/[0.05]
              px-5 py-4
              outline-none
            "
          />

          <input
            type="password"
            name="confirmPassword"
            value={
              passwords.confirmPassword
            }
            onChange={
              handlePasswordChange
            }
            placeholder="Confirm Password"
            className="
              rounded-2xl
              border border-white/10
              bg-white/[0.05]
              px-5 py-4
              outline-none
            "
          />

        </div>

        <button
          onClick={updateSecurity}
          className="
            mt-6
            rounded-2xl
            bg-gradient-to-r
            from-violet-500
            to-fuchsia-500
            px-6 py-4
            font-semibold
            transition-all duration-300
            hover:scale-[1.02]
          "
        >

          Update Security Settings

        </button>

      </div>

    </div>
  );
}

export default SettingsPage;