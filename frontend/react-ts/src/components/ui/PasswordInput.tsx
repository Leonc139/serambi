import Input from "@/components/ui/Input";
import { Eye, EyeOff } from "lucide-react";
import { useState, type ComponentProps } from "react";

type PasswordInputProps = Omit<ComponentProps<"input">, "type">

const PasswordInput = (props: PasswordInputProps) => {
    const [visible, setVisible] = useState(false);

    const Icon = visible ? EyeOff : Eye

    return (
        <div className="relative">
            <Input {...props} type={visible ? "text" : "password"} className="pr-10" />

            <button
                type="button"
                onClick={() => setVisible(!visible)}
                aria-label={visible ? "Sembunyikan password" : "Tampilkan password"}
                className="absolute top-1/2 right-1.5 -translate-y-1/2 cursor-pointer rounded-md p-1.5 text-gray-500 dark:text-gray-400"
            >
                <Icon aria-hidden="true" className="size-4" />
            </button>
        </div>
    )
}

export default PasswordInput;