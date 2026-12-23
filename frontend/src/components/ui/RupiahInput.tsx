import Input from "@/components/ui/Input";
import type { ComponentProps } from "react";

type RupiahInputProps = Omit<ComponentProps<"input">, "type" | "value" | "onChange"> & {
    value: number | undefined;
    onChange: (value: number) => void;
}

export default function RupiahInput({ value, onChange, ...props }: RupiahInputProps) {
    const display = typeof value === "number" && !Number.isNaN(value)
        ? value.toLocaleString("id-ID")
        : ""

    return (
        <Input
            {...props}
            type="text"
            inputMode="numeric"
            value={display}
            onChange={(e) => {
                const digits = e.target.value.replace(/\D/g, "")
                onChange(digits === "" ? NaN : Number(digits))
            }}
        />
    )
}