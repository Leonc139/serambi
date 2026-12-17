import Button from "@/components/ui/button/Button";
import { buttonClasses } from "@/components/ui/button/buttonClasses";
import FormAlert from "@/components/ui/FormAlert";
import FormField from "@/components/ui/FormField";
import PasswordInput from "@/components/ui/PasswordInput";
import { useToast } from "@/components/ui/toast/useToast";
import { useChangePassword } from "@/features/auth/hooks/useChangePassword";
import { changePasswordSchema, type ChangePasswordInput } from "@/features/auth/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleArrowLeft } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link } from "react-router";

export default function ChangePasswordPage() {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm<ChangePasswordInput>({
        resolver: zodResolver(changePasswordSchema),
        defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" }
    });

    const { mutate, isPending, error } = useChangePassword();
    const { toast } = useToast();

    const onSubmit = (data: ChangePasswordInput) => {
        mutate(data, {
            onSuccess: () => {
                reset();
                toast("Password berhasil diganti");
            }
        })
    }

    return (
        <section className="mx-auto flex w-full max-w-md flex-col gap-4">
            <Link to="/" className="flex items-center gap-2 self-start text-sm text-gray-500 hover:text-brand-600 dark:text-gray-400 dark:hover:text-brand-400">
                <CircleArrowLeft aria-hidden="true" className="size-4" />
                Kembali ke daftar
            </Link>

            <h1 className="text-2xl font-bold text-brand-600 sm:text-3xl dark:text-brand-400">Ganti password</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
                Setelah diganti, perangkat lain yang sedang masuk akan keluar otomatis.
            </p>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900"
            >
                <FormField label="Password lama" error={errors.currentPassword?.message}>
                    {(fieldProps) => (
                        <PasswordInput autoComplete="current-password" {...fieldProps} {...register("currentPassword")} />
                    )}
                </FormField>

                <FormField label="Password baru" error={errors.newPassword?.message}>
                    {(fieldProps) => (
                        <PasswordInput autoComplete="new-password" {...fieldProps} {...register("newPassword")} />
                    )}
                </FormField>

                <FormField label="Ulangi password baru" error={errors.confirmPassword?.message}>
                    {(fieldProps) => (
                        <PasswordInput autoComplete="new-password" {...fieldProps} {...register("confirmPassword")} />
                    )}
                </FormField>

                {error && <FormAlert>{error.message}</FormAlert>}

                <div className="flex gap-3">
                    <Button type="submit" disabled={isPending} className="flex-1 sm:flex-none">
                        {isPending ? "Menyimpan..." : "Simpan"}
                    </Button>
                    <Link to="/" className={buttonClasses("secondary", "flex-1 text-center sm:flex-none")}>
                        Batal
                    </Link>
                </div>
            </form>
        </section>
    )
}