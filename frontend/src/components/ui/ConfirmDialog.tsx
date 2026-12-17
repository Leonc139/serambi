import Button from "@/components/ui/button/Button";
import Modal from "@/components/ui/Modal";

type ConfirmDialogProps = {
    open: boolean;
    title: string;
    description: string;
    confirmLabel?: string | undefined;
    pendingLabel?: string | undefined;
    isPending?: boolean | undefined;
    onConfirm: () => void;
    onCancel: () => void;
}
export default function ConfirmDialog({
    open,
    title,
    description,
    confirmLabel = "Hapus",
    pendingLabel = "Memproses...",
    isPending,
    onConfirm,
    onCancel
}: ConfirmDialogProps) {
    return (
        <Modal open={open} title={title} onClose={onCancel}>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{description}</p>
            <div className="mt-6 flex justify-end gap-2">
                <Button variant="secondary" onClick={onCancel} disabled={isPending}>Batal</Button>
                <Button variant="danger" onClick={onConfirm} disabled={isPending}>
                    {isPending ? pendingLabel : confirmLabel}
                </Button>
            </div>
        </Modal>
    )
}
