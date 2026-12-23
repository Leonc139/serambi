import DeleteAccountDialog from "@/components/ui/DeleteAccountDialog";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { useLogout } from "@/features/auth/hooks/useLogout";
import { useDismiss } from "@/lib/useDismiss";
import { ChevronDown, KeyRound, LogOut, Package, Store, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { Link } from "react-router";

const itemBase = "flex w-full cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-left text-sm disabled:opacity-60";
const itemClasses = `${itemBase} text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800`;
const dangerClasses = `${itemBase} text-red-700 hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-950`;

export default function UserMenu({ username, role }: { username: string, role: string }) {
    const [open, setOpen] = useState(false);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const { mutate: logout, isPending } = useLogout();

    useDismiss(
        open,
        wrapperRef,
        () => setOpen(false),
        () => {
            setOpen(false);
            buttonRef.current?.focus();
        }
    );

    return (
        <div ref={wrapperRef} className="relative">
            <button
                ref={buttonRef}
                type="button"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                aria-controls="menu-pengguna"
                aria-label={`Menu akun ${username}`}
                className="flex cursor-pointer items-center gap-2 rounded-full p-1 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
                <span
                    aria-hidden="true"
                    className="flex size-8 items-center justify-center rounded-full bg-brand-100 text-sm font-semibold text-brand-700 dark:bg-brand-900 dark:text-brand-200"
                >
                    {username.charAt(0).toUpperCase()}
                </span>
                <span className="hidden text-sm font-medium text-gray-700 sm:inline dark:text-gray-200">
                    {username}
                </span>
                <ChevronDown aria-hidden="true" className="mr-1 hidden size-4 text-gray-500 sm:block dark:text-gray-400" />
            </button>

            {open && (
                <div
                    id="menu-pengguna"
                    className="absolute right-0 z-20 mt-2 w-52 rounded-xl border border-gray-200 bg-white p-1 shadow-lg dark:border-gray-800 dark:bg-gray-900"
                >
                    {role === "admin" && (
                        <>
                            <Link to="/admin/products" onClick={() => setOpen(false)} className={itemClasses}>
                                <Store aria-hidden="true" className="size-4" />
                                Kelola produk
                            </Link>
                            <hr className="my-1 border-gray-200 dark:border-gray-800" />
                        </>
                    )}

                    <Link to="/orders" onClick={() => setOpen(false)} className={itemClasses}>
                        <Package aria-hidden="true" className="size-4" />
                        Riwayat pesanan
                    </Link>

                    <hr className="my-1 border-gray-200 dark:border-gray-800" />

                    <Link to="/account/password" onClick={() => setOpen(false)} className={itemClasses}>
                        <KeyRound aria-hidden="true" className="size-4" />
                        Ganti password
                    </Link>
                    <ThemeToggle menuClassName={itemClasses} />

                    <hr className="my-1 border-gray-200 dark:border-gray-800" />

                    <button type="button" disabled={isPending} onClick={() => logout()} className={itemClasses}>
                        <LogOut aria-hidden="true" className="size-4" />
                        {isPending ? "Keluar..." : "Keluar"}
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setOpen(false);
                            setConfirmOpen(true);
                        }}
                        className={dangerClasses}
                    >
                        <Trash2 aria-hidden="true" className="size-4" />
                        Hapus akun
                    </button>
                </div>
            )}

            <DeleteAccountDialog open={confirmOpen} onClose={() => setConfirmOpen(false)} />
        </div>
    )
}