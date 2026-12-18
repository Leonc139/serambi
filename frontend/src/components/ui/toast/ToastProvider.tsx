import { ToastContext, type ToastType } from "@/components/ui/toast/ToastContext";
import clsx from "clsx";
import { useCallback, useMemo, useRef, useState, type ReactNode } from "react";

type ToastItem = {
    id: number;
    message: string;
    type: ToastType;
};

const TOAST_DURATION = 4000;

export function ToastProvider({ children }: { children: ReactNode }) {
    const [toasts, setToasts] = useState<ToastItem[]>([]);
    const nextId = useRef(0);

    const toast = useCallback((message: string, type: ToastType = "success") => {
        // Mengambil nomor unik untuk toast
        const id = nextId.current++;

        // Menambahkan toast baru ke akhir daftar
        setToasts((current) => [...current, { id, message, type }].slice(-3));

        // Buang toast setelah 4 detik
        setTimeout(() => {
            setToasts((current) => current.filter((item) => item.id !== id));
        }, TOAST_DURATION);
    }, []);

    // dibagikan lewat Context supaya komponen lain bisa memanggil toast()
    const value = useMemo(() => ({ toast }), [toast]);

    return (
        <ToastContext.Provider value={value}>
            {children}

            <div
                role="status"
                className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex flex-col gap-2 sm:inset-x-auto sm:top-20 sm:right-4 sm:bottom-auto sm:w-80"
            >
                {toasts.map((item) => (
                    <div
                        key={item.id}
                        className={clsx(
                            "pointer-events-auto rounded-md px-4 py-3 text-sm text-white shadow-lg",
                            item.type === "success" ? "bg-green-600" : "bg-red-600",
                        )}
                    >
                        {item.message}
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );

}