import { Moon, Sun } from "lucide-react";
import { useState } from "react";

function ThemeToggle({ menuClassName }: { menuClassName?: string }) {
    const [isDark, setIsDark] = useState(() =>
        document.documentElement.classList.contains("dark"),
    );

    function toggle() {
        const next = !isDark;
        document.documentElement.classList.toggle("dark", next);
        localStorage.setItem("theme", next ? "dark" : "light");
        setIsDark(next);
    }

    const label = isDark ? "Mode terang" : "Mode gelap"
    const Icon = isDark ? Sun : Moon

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label={label}
            className={menuClassName ?? "cursor-pointer rounded-md p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"}
        >
            <Icon aria-hidden="true" className={menuClassName ? "size-4" : "size-5"} />
            {menuClassName && label}
        </button>
    );
}

export default ThemeToggle;