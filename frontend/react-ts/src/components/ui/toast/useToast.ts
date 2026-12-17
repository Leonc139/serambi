import { ToastContext } from "@/components/ui/toast/ToastContext";
import { useContext } from "react";

export function useToast() {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error("useToast harus dipakai di dalam ToastProvider");
    }
    return context;
}