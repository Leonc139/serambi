import { useEffect, type RefObject } from "react";

export function useDismiss(
    open: boolean,
    ref: RefObject<HTMLElement | null>,
    onOutside: () => void,
    onEscape: () => void,
) {
    useEffect(() => {
        if (!open) return;

        const onPointerDown = (event: PointerEvent) => {
            if (!ref.current?.contains(event.target as Node)) onOutside();
        };
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onEscape();
        };

        document.addEventListener("pointerdown", onPointerDown);
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.removeEventListener("pointerdown", onPointerDown);
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [open, ref, onOutside, onEscape]);

}