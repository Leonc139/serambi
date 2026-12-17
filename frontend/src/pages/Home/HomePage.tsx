import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import LoadingState from "@/components/ui/LoadingState";
import { useProducts } from "@/features/products/hooks/useProducts";
import { formatRupiah } from "@/lib/format";

export default function HomePage() {
    const { data: products, isPending, error } = useProducts()

    if (isPending) return <LoadingState />
    if (error) return <ErrorState message={error.message} />
    if (products.length === 0) return <EmptyState message="Belum ada produk" />

    return (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {products.map((product) => (
                <li key={product.id} className="rounded-xl border border-gray-200 bg-white p-3 dark:border-gray-800 dark:bg-gray-900">
                    <img src={product.imageUrl} alt={product.name} loading="lazy" className="aspect-square w-full object-contain" />
                    <h2 className="mt-2 line-clamp-2 text-sm font-medium">{product.name}</h2>
                    <p className="mt-1 font-bold text-brand-600 dark:text-brand-400">{formatRupiah(product.price)}</p>
                </li>
            ))}
        </ul>
    )
}