import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

type ModalProps = {
    open: boolean;
    title: string;
    onClose: () => void;
    children: ReactNode;
}

export default function Modal({ open, title, onClose, children }: ModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
    }, [open]);

    return (
        <dialog
            ref={dialogRef}
            onClose={onClose}
            onClick={(event) => {
                // klik di area gelap (bukan di isi dialog) menutup dialog
                if (event.target === event.currentTarget) onClose();
            }}
            className="m-auto w-[calc(100%-2rem)] max-w-md overflow-visible rounded-xl p-0 shadow-xl backdrop:bg-black/40 bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100"
        >
            <div className="p-6">
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</h2>
                    <button
                        type="button"
                        aria-label="Tutup"
                        onClick={onClose}
                        className="cursor-pointer rounded-md p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:text-gray-500 dark:hover:bg-gray-800 dark:hover:text-gray-300"
                    >
                        <X aria-hidden="true" className="size-5" />
                    </button>
                </div>

                {open && children}
            </div>
        </dialog>
    );
}