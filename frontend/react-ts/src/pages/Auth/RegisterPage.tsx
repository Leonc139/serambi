import AuthLayout from "@/components/AuthLayout";
import Button from "@/components/ui/button/Button";
import FormAlert from "@/components/ui/FormAlert";
import FormField from "@/components/ui/FormField";
import Input from "@/components/ui/Input";
import PasswordInput from "@/components/ui/PasswordInput";
import { useRegister } from "@/features/auth/hooks/useRegister";
import { registerSchema, type RegisterInput } from "@/features/auth/schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Link, useNavigate } from "react-router";

export default function RegisterPage() {
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<RegisterInput>({
        resolver: zodResolver(registerSchema),
        defaultValues: { username: "", email: "", password: "" }
    });

    const { mutate, isPending, error } = useRegister();
    const navigate = useNavigate();

    const onSubmit = (data: RegisterInput) => {
        mutate(data, {
            onSuccess: () => navigate("/login")
        });
    };

    return (
        <AuthLayout
            title="Daftar"
            subtitle="Daftar untuk bisa memulai tugasmu."
            footer={
                <>
                    Sudah punya akun?{" "}
                    <Link to="/login" className="font-medium text-blue-600 underline underline-offset-2 dark:text-blue-400">
                        Masuk
                    </Link>
                </>
            }
        >
            <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
                <FormField label="Username" error={errors.username?.message}>
                    {(fieldProps) => (
                        <Input type="text" autoComplete="username" {...fieldProps} {...register("username")} />
                    )}
                </FormField>

                <FormField label="Email" error={errors.email?.message}>
                    {(fieldProps) => (
                        <Input type="email" autoComplete="email" {...fieldProps} {...register("email")} />
                    )}
                </FormField>

                <FormField label="Password" error={errors.password?.message}>
                    {(fieldProps) => (
                        <PasswordInput autoComplete="new-password" {...fieldProps} {...register("password")} />
                    )}
                </FormField>

                {error && <FormAlert>{error.message}</FormAlert>}

                <Button type="submit" disabled={isPending}>
                    {isPending ? "Memproses..." : "Daftar"}
                </Button>
            </form>
        </AuthLayout>
    )
}
