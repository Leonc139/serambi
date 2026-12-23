import Button from "@/components/ui/button/Button";
import { buttonClasses } from "@/components/ui/button/buttonClasses";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import Input from "@/components/ui/Input";
import LoadingState from "@/components/ui/LoadingState";
import { useToast } from "@/components/ui/toast/useToast";
import { useCategories } from "@/features/products/hooks/useCategories";
import { useDeleteProduct } from "@/features/products/hooks/useDeleteProduct";
import { useProducts } from "@/features/products/hooks/useProducts";
import type { Product } from "@/features/products/schema";
import { capitalize, formatRupiah } from "@/lib/format";
import { useDebounce } from "@/lib/useDebounce";
import { useQueryParam } from "@/lib/useQueryParams";
import { Pencil, SearchX, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router";

export default function AdminProductsPage() {
    const location = useLocation()
    const [q, setQ] = useQueryParam("q")
    const debouncedQ = useDebounce(q.trim(), 400)

    const { data, isPending, error, isPlaceholderData } = useProducts({ q: debouncedQ, limit: 100 })
    const products = data?.products ?? []

    const { data: categories = [] } = useCategories();
    const { mutate, isPending: isDeleting } = useDeleteProduct();
    const { toast } = useToast();
    const [target, setTarget] = useState<Product | null>(null);

    if (isPending) return <LoadingState />
    if (error) return <ErrorState message={error.message} />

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

            <Input
                type="search"
                aria-label="Cari produk"
                placeholder="Cari produk..."
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="mb-4"
            />

            {products.length === 0 ? (
                debouncedQ ? (
                    <EmptyState
                        icon={SearchX}
                        message="Produk tidak ditemukan"
                        description={`Tidak ada produk yang cocok dengan "${debouncedQ}".`}
                        action={<Button onClick={() => setQ("")}>Hapus pencarian</Button>}
                    />
                ) : (
                    <EmptyState
                        message="Belum ada produk"
                        description="Tambahkan produk pertama untuk mulai berjualan."
                        action={<Link to="/admin/products/new" className={buttonClasses("primary", "inline-block")}>Tambah produk pertama</Link>}
                    />
                )
            ) : (
                <ul className={isPlaceholderData ? "space-y-3 opacity-60" : "space-y-3"}>
                    {products.map((product) => (
                        <li
                            key={product.id}
                            className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-3 dark:border-gray-800 dark:bg-gray-900"
                        >
                            <Link
                                to={`/products/${product.id}`}
                                state={{ from: `/admin/products${location.search}` }}
                                className="flex min-w-0 flex-1 items-center gap-3"
                            >
                                <img
                                    src={product.imageUrl}
                                    alt={product.name}
                                    className="size-16 shrink-0 rounded-lg object-cover"
                                />
                                <div className="min-w-0 flex-1 space-y-0.5">
                                    <p className="line-clamp-2 wrap-break-word font-medium" title={product.name}>{product.name}</p>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        {capitalize(categoryName(product.categoryId))}
                                    </p>
                                    <p className={product.stock === 0
                                        ? "text-sm font-medium text-red-600 dark:text-red-400"
                                        : "text-sm text-gray-500 dark:text-gray-400"}
                                    >
                                        Stok {product.stock}
                                    </p>
                                    <p className="pt-1 font-bold text-brand-600 dark:text-brand-400">
                                        {formatRupiah(product.price)}
                                    </p>
                                </div>
                            </Link>
                            <div className="flex shrink-0 flex-col gap-2">
                                <Link
                                    to={`/admin/products/${product.id}/edit`}
                                    aria-label={`Ubah ${product.name}`}
                                    className="flex size-9 items-center justify-center rounded-md border border-brand-400 bg-white text-gray-700 hover:bg-brand-50 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800"
                                >
                                    <Pencil aria-hidden="true" className="size-4" />
                                </Link>
                                <button
                                    type="button"
                                    aria-label={`Hapus ${product.name}`}
                                    onClick={() => setTarget(product)}
                                    className="flex size-9 cursor-pointer items-center justify-center rounded-md bg-red-600 text-white hover:bg-red-700"
                                >
                                    <Trash2 aria-hidden="true" className="size-4" />
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}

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