import { PackageOpen, type LucideIcon } from "lucide-react"
import type { ReactNode } from "react"

type EmptyStateProps = {
    message: string
    description?: string
    icon?: LucideIcon
    action?: ReactNode
}

export default function EmptyState({ message, description, icon: Icon = PackageOpen, action }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-gray-300 px-4 py-12 text-center dark:border-gray-700">
            <div className="flex size-16 items-center justify-center rounded-full bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
                <Icon aria-hidden="true" className="size-8" />
            </div>
            <p className="mt-4 font-semibold">{message}</p>
            {description && <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{description}</p>}
            {action && <div className="mt-5">{action}</div>}
        </div>
    )
}