import { useId, type ReactNode } from "react";

type FieldProps = {
    id: string;
    "aria-invalid": boolean;
    "aria-describedby": string | undefined;
}

type FormFieldProps = {
    label: string;
    error?: string;
    children: (fieldProps: FieldProps) => ReactNode;
}

function FormField({ label, error, children }: FormFieldProps) {
    const id = useId();
    const errorId = `${id}-error`;

    return (
        <div className="flex flex-col gap-1">
            <label htmlFor={id} className="text-sm font-medium text-gray-700 dark:text-gray-200">{label}</label>
            {children({
                id,
                "aria-invalid": !!error,
                "aria-describedby": error ? errorId : undefined,
            })}
            {error && <p id={errorId} role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>}
        </div>
    )
}

export default FormField