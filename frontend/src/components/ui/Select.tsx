import clsx from "clsx";
import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";

type SelectProps = ComponentProps<"select">

const Select = ({ className, ...props }: SelectProps) => {
    return (
        <div className="relative w-full">
            <select
                className={clsx("custom-select w-full appearance-none rounded-md border border-gray-300 bg-white pl-3 pr-8 py-1.5 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200 aria-invalid:border-red-500 dark:border-gray-700 dark:bg-gray-900 dark:focus:ring-brand-900", className)}
                {...props}
            />

            <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-gray-500 dark:text-gray-400"
            />
        </div>
    )
}

export default Select;