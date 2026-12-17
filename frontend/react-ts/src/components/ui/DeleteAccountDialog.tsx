import Button from "@/components/ui/button/Button";
import FormAlert from "@/components/ui/FormAlert";
import FormField from "@/components/ui/FormField";
import Modal from "@/components/ui/Modal";
import PasswordInput from "@/components/ui/PasswordInput";
import { useDeleteAccount } from "@/features/auth/hooks/useDeleteAccount";
import { deleteAccountSchema, type DeleteAccountInput } from "@/features/auth/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

function DeleteAccountForm({ onCancel }: { onCancel: () => void }) {
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<DeleteAccountInput>({
        resolver: zodResolver(deleteAccountSchema),
        defaultValues: { password: "" }
    });

    const { mutate, isPending, error } = useDeleteAccount();

    return (
        <form className="flex flex-col gap-4" onSubmit={handleSubmit((data) => mutate(data))}>
            <p className="text-sm text-gray-600 dark:text-gray-400">
                Semua tugas dan kategorimu akan dihapus permanen dan tidak bisa dikembalikan.
                Masukkan password untuk melanjutkan.
            </p>

            <FormField label="Password" error={errors.password?.message}>
                {(fieldProps) => (
                    <PasswordInput autoComplete="current-password" {...fieldProps} {...register("password")} />
                )}
            </FormField>

            {error && <FormAlert>{error.message}</FormAlert>}

            <div className="flex justify-end gap-2">
                <Button variant="secondary" onClick={onCancel} disabled={isPending}>Batal</Button>
                <Button type="submit" variant="danger" disabled={isPending}>
                    {isPending ? "Menghapus..." : "Hapus akun"}
                </Button>
            </div>
        </form>
    );

}

export default function DeleteAccountDialog({ open, onClose }: { open: boolean, onClose: () => void }) {
    return (
        <Modal open={open} title="Hapus akun" onClose={onClose}>
            <DeleteAccountForm onCancel={onClose} />
        </Modal>
    )
}