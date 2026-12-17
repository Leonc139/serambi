import { buttonClasses, type Variant } from "@/components/ui/button/buttonClasses";
import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<"button"> & {
    variant?: Variant;
}

const Button = ({ variant = "primary", className, ...props }: ButtonProps) => {
    return (
        <button
            type="button"
            className={buttonClasses(variant, className)}
            {...props}
        />
    )
}

export default Button;