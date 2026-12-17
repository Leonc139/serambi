import { Loader2 } from "lucide-react"

function LoadingState() {
    return (
        <div
            role="status"
            className="flex items-center justify-center gap-2 py-8 text-gray-500 dark:text-gray-400"
        >
            <Loader2 className="size-5 animate-spin" aria-hidden="true" />
            <span>Memuat...</span>
        </div>
    )
}

export default LoadingState
