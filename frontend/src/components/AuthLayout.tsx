import ThemeToggle from "@/components/ui/ThemeToggle";
import type { ReactNode } from "react";

type AuthLayoutProps = {
    title: string;
    subtitle: string;
    footer: ReactNode;
    children: ReactNode;
};

export default function AuthLayout({ title, subtitle, footer, children }: AuthLayoutProps) {
    return (
        <main className="relative flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 py-10 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
            <div className="absolute top-4 right-4">
                <ThemeToggle />
            </div>

            <div className="flex items-center gap-2 text-3xl font-bold text-brand-600 dark:text-brand-400">
                <img src="/logo.svg" alt="" className="size-9" />
                Serambi
            </div>
            <p className="mt-2 mb-6 text-center text-sm text-gray-500 dark:text-gray-400">
                Serambi dan Belanja santai dari serambi rumah.
            </p>

            <div className="w-full max-w-sm rounded-2xl border border-gray-200 bg-white p-6 shadow-lg dark:border-gray-800 dark:bg-gray-900">
                <h1 className="text-2xl font-bold">{title}</h1>
                <p className="mt-1 mb-6 text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>

                {children}

                <p className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">{footer}</p>
            </div>
        </main>
    );
}