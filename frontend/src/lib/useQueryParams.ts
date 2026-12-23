import { useSearchParams } from "react-router";

// satu parameter di URL, dipakai seperti useState: const [q, setQ] = useQueryParam("q")
export function useQueryParam(key: string) {
    const [params, setParams] = useSearchParams()
    const value = params.get(key) ?? ""

    function setValue(next: string) {
        setParams((prev) => {
            if (next) prev.set(key, next)
            else prev.delete(key)
            return prev
        }, { replace: true })
    }

    return [value, setValue] as const
}