import clsx from "clsx";

export type Variant = "primary" | "danger" | "secondary" | "accent";

const buttonStyles: Record<Variant, string> = {
    primary: "bg-brand-600 text-white disabled:bg-gray-400 disabled:text-gray-600 hover:bg-brand-700 dark:disabled:bg-gray-700 dark:disabled:text-gray-500",
    danger: "bg-red-600 text-white disabled:bg-gray-400 disabled:text-gray-600 hover:bg-red-700 dark:disabled:bg-gray-700 dark:disabled:text-gray-500",
    secondary: "border border-brand-400 bg-white text-black disabled:bg-gray-400 disabled:text-gray-600 hover:bg-brand-50 dark:bg-gray-900 dark:text-gray-100 dark:hover:bg-gray-800 dark:disabled:bg-gray-700 dark:disabled:text-gray-500",
    accent: "bg-accent-500 text-white hover:bg-accent-600 disabled:bg-gray-400 disabled:text-gray-600 dark:disabled:bg-gray-700 dark:disabled:text-gray-500"
};

export function buttonClasses(variant: Variant = "primary", className?: string) {
    return clsx(
        "rounded-md px-3 py-2 text-sm font-medium sm:px-4 cursor-pointer disabled:cursor-not-allowed",
        buttonStyles[variant],
        className,
    );
}