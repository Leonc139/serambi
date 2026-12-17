import clsx from "clsx";
import type { ComponentProps } from "react";

type InputProps = ComponentProps<"input">

const Input = ({ className, ...props }: InputProps) => {
    return (
        <input
            className={clsx("w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200 aria-invalid:border-red-500 dark:border-gray-700 dark:bg-gray-900 dark:focus:ring-brand-900", className)}
            {...props}
        />
    )
}

export default Input;