import LoadingState from "@/components/ui/LoadingState";
import ThemeToggle from "@/components/ui/ThemeToggle";
import UserMenu from "@/components/UserMenu";
import { useMe } from "@/features/auth/hooks/useMe";
import { useCart } from "@/features/cart/store";
import { ShoppingCart } from "lucide-react";
import { Suspense } from "react";
import { Link, Outlet } from "react-router"

const container = "mx-auto w-full max-w-3xl px-4";

function Layout() {
    const { data: user } = useMe();

    // menghitung jumlah semua barang dikeranjang
    const count = useCart((state) => state.items.reduce((total, item) => total + item.quantity, 0));

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
            <header className="sticky top-0 z-20 border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
                <div className={`${container} h-16 flex items-center justify-between`}>
                    <Link
                        to="/"
                        className="flex items-center gap-2 text-xl font-bold text-brand-600 dark:text-brand-400"
                    >
                        <img src="/logo.svg" alt="" className="size-6" />
                        Serambi
                    </Link>

                    <div className="flex items-center gap-3">
                        {!user && <ThemeToggle />}

                        <Link to="/cart" aria-label={`Keranjang, ${count} barang`} className="relative p-1">
                            <ShoppingCart aria-hidden="true" className="size-5" />
                            {count > 0 && (
                                <span className="absolute -top-1 -right-2 min-w-5 rounded-full bg-accent-500 px-1 text-center text-xs font-bold text-white">{count}</span>
                            )}
                        </Link>

                        {user ? (
                            <UserMenu username={user.username} role={user.role} />
                        ) : (
                            <Link to="/login" className="text-sm font-medium text-brand-600 dark:text-brand-400">Masuk</Link>
                        )}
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
