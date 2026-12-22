import Button from "@/components/ui/button/Button";
import { buttonClasses } from "@/components/ui/button/buttonClasses";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import LoadingState from "@/components/ui/LoadingState";
import { useToast } from "@/components/ui/toast/useToast";
import { useCategories } from "@/features/products/hooks/useCategories";
import { useDeleteProduct } from "@/features/products/hooks/useDeleteProduct";
import { useProducts } from "@/features/products/hooks/useProducts";
import type { Product } from "@/features/products/schema";
import { formatRupiah } from "@/lib/format";
import { useState } from "react";
import { Link } from "react-router";

export default function AdminProductsPage() {
    const { data: products = [], isPending, error } = useProducts();
    const { data: categories = [] } = useCategories();
    const { mutate, isPending: isDeleting } = useDeleteProduct();
    const { toast } = useToast();
    const [target, setTarget] = useState<Product | null>(null);

    if (isPending) return <LoadingState />
    if (error) return <ErrorState message={error.message} />
    if (products.length === 0) return (
        <EmptyState
            message="Belum ada produk"
            description="Tambahkan produk pertama untuk mulai berjualan."
            action={<Link to="/admin/products/new" className={buttonClasses("primary", "inline-block")}>Tambah produk pertama</Link>}
        />
    )

    const categoryName = (categoryId: number) =>
        categories.find((category) => category.id === categoryId)?.name ?? "-"

    function handleDelete() {
        if (!target) return

        mutate(target.id, {
            onSuccess: () => {
                toast("Produk dihapus")
                setTarget(null)
            }
        })
    }

    return (
        <>
            <div className="mb-4 flex items-center justify-between">
                <h1 className="text-xl font-bold">Kelola produk</h1>
                <Link to="/admin/products/new" className={buttonClasses("primary")}>
                    Tambah produk
                </Link>
            </div>

            <ul className="space-y-3">
                {products.map((product) => (
                    <li
                        key={product.id}
                        className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-3 dark:border-gray-800 dark:bg-gray-900"
                    >
                        <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="size-16 shrink-0 rounded-lg object-cover"
                        />
                        <div className="min-w-0 flex-1">
                            <p className="truncate font-medium">{product.name}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                {categoryName(product.categoryId)} · Stok {product.stock}
                            </p>
                            <p className="font-bold text-brand-600 dark:text-brand-400">
                                {formatRupiah(product.price)}
                            </p>
                        </div>
                        <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                            <Link
                                to={`/admin/products/${product.id}/edit`}
                                className={buttonClasses("secondary", "text-center")}
                            >
                                Ubah
                            </Link>
                            <Button variant="danger" onClick={() => setTarget(product)}>
                                Hapus
                            </Button>
                        </div>
                    </li>
                ))}
            </ul>

            <ConfirmDialog
                open={target !== null}
                title="Hapus produk?"
                description={`"${target?.name}" akan dihapus permanen.`}
                isPending={isDeleting}
                onConfirm={handleDelete}
                onCancel={() => setTarget(null)}
            />
        </>
    )
}