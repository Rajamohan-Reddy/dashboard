import {
  Moon,
  Sun,
} from "lucide-react";

import useTheme from "../../hooks/useTheme";

function ThemeToggle() {

  const {
    theme,
    toggleTheme,
  } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900 transition hover:border-zinc-700 dark:bg-zinc-900 light:bg-white"
    >

      {theme === "dark" ? (
        <Sun size={20} />
      ) : (
        <Moon size={20} />
      )}

    </button>
  );
}

export default ThemeToggle;