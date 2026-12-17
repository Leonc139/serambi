import LoadingState from "@/components/ui/LoadingState";
import ThemeToggle from "@/components/ui/ThemeToggle";
import UserMenu from "@/components/UserMenu";
import { useMe } from "@/features/auth/hooks/useMe";
import { Suspense } from "react";
import { Link, Outlet } from "react-router"

const container = "mx-auto w-full max-w-3xl px-4";

function Layout() {
    const { data: user } = useMe();

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
            <header className="border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
                <div className={`${container} py-3 flex items-center justify-between`}>
                    <Link
                        to="/"
                        className="flex items-center gap-2 text-xl font-bold text-brand-600 dark:text-brand-400"
                    >
                        <img src="/logo.svg" alt="" className="size-6" />
                        Serambi
                    </Link>

                    <div className="flex items-center gap-3">
                        <ThemeToggle />
                        {user && <UserMenu username={user.username} />}
                    </div>
                </div>
            </header>
            <main className={`${container} py-4`}>
                <Suspense fallback={<LoadingState />}>
                    <Outlet />
                </Suspense>
            </main>
        </div>
    )
}

export default Layout
