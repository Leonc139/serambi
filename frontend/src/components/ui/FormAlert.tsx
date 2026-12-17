import type { ReactNode } from "react";

export default function FormAlert({ children }: { children: ReactNode }) {
    return (
        <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
            {children}
        </p>
    );
}