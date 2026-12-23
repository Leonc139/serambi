import { useEffect, useRef } from "react"

export function useInView<T extends Element>(
    onInView: () => void,
    { enabled = true, rootMargin = "300px" } = {}
) {
    const ref = useRef<T>(null)

    useEffect(() => {
        const element = ref.current
        if (!enabled || !element) return

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0]?.isIntersecting) onInView()
            },
            { rootMargin }
        )
        observer.observe(element)

        return () => observer.disconnect()
    }, [enabled, rootMargin, onInView])

    return ref
}