import { Moon, Sun } from "lucide-react";
import { useState } from "react";

function ThemeToggle() {
    const [isDark, setIsDark] = useState(() =>
        document.documentElement.classList.contains("dark"),
    );

    function toggle() {
        const next = !isDark;
        document.documentElement.classList.toggle("dark", next);
        localStorage.setItem("theme", next ? "dark" : "light");
        setIsDark(next);
    }

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label={isDark ? "Pakai mode terang" : "Pakai mode gelap"}
            className="rounded-md p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
        >
            {isDark ? (
                <Sun aria-hidden="true" className="size-5" />
            ) : (
                <Moon aria-hidden="true" className="size-5" />
            )}
        </button>
    );
}

export default ThemeToggle;