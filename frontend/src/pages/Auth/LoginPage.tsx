import AuthLayout from "@/components/AuthLayout";
import Button from "@/components/ui/button/Button";
import FormAlert from "@/components/ui/FormAlert";
import FormField from "@/components/ui/FormField";
import Input from "@/components/ui/Input";
import PasswordInput from "@/components/ui/PasswordInput";
import { useLogin } from "@/features/auth/hooks/useLogin";
import { loginSchema, type LoginInput } from "@/features/auth/schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Link, useLocation, useNavigate } from "react-router";

export default function LoginPage() {
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<LoginInput>({
        resolver: zodResolver(loginSchema),
        defaultValues: { email: "", password: "" }
    });

    const { mutate, isPending, error } = useLogin();
    const navigate = useNavigate();
    const location = useLocation();

    const onSubmit = (data: LoginInput) => {
        mutate(data, {
            onSuccess: () => navigate(location.state?.from ?? "/", { replace: true })
        });
    };

    return (
        <AuthLayout
            title="Masuk"
            subtitle="Masuk untuk melanjutkan belanja."
            footer={
                <>
                    Belum punya akun?{" "}
                    <Link to="/register" className="font-medium text-brand-600 underline underline-offset-2 dark:text-brand-400">
                        Daftar
                    </Link>
                </>
            }

        >
            <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
                <FormField label="Email" error={errors.email?.message}>
                    {(fieldProps) => (
                        <Input type="email" autoComplete="email" {...fieldProps} {...register("email")} />
                    )}
                </FormField>

                <FormField label="Password" error={errors.password?.message}>
                    {(fieldProps) => (
                        <PasswordInput autoComplete="current-password" {...fieldProps} {...register("password")} />
                    )}
                </FormField>

                {error && <FormAlert>{error.message}</FormAlert>}

                <Button type="submit" disabled={isPending}>
                    {isPending ? "Memproses..." : "Masuk"}
                </Button>
            </form>
        </AuthLayout>
    )
}
