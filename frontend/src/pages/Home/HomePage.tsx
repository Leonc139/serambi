import Button from "@/components/ui/button/Button";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import Input from "@/components/ui/Input";
import LoadingState from "@/components/ui/LoadingState";
import Select from "@/components/ui/Select";
import { useCategories } from "@/features/products/hooks/useCategories";
import { useProducts } from "@/features/products/hooks/useProducts";
import { capitalize, formatRupiah } from "@/lib/format";
import { SearchX } from "lucide-react";
import { Link, useSearchParams } from "react-router";

export default function HomePage() {
    const { data: products, isPending, error } = useProducts()
    const { data: categories = [] } = useCategories()

    const [params, setParams] = useSearchParams()
    const q = params.get("q") ?? ""
    const kategori = params.get("kategori") ?? ""

    function setFilter(key: string, value: string) {
        setParams((prev) => {
            if (value) prev.set(key, value)
            else prev.delete(key)
            return prev
        }, { replace: true })
    }

    if (isPending) return <LoadingState />
    if (error) return <ErrorState message={error.message} />
    if (products.length === 0) return <EmptyState message="Belum ada produk" />

    const filtered = products.filter((product) =>
        product.name.toLowerCase().includes(q.toLowerCase()) &&
        (!kategori || product.categoryId === Number(kategori))
    )

    return (
        <>
            <div className="sticky top-16 z-10 -mx-4 -mt-4 mb-4 flex flex-col gap-2 bg-gray-50 px-4 pt-4 pb-3 sm:flex-row dark:bg-gray-950">
                <Input type="search" aria-label="Cari produk" placeholder="Cari produk..." value={q} onChange={(e) => setFilter("q", e.target.value)} />
                <Select aria-label="Kategori" value={kategori} onChange={(e) => setFilter("kategori", e.target.value)}>
                    <option value="">Semua kategori</option>
                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>{capitalize(category.name)}</option>
                    ))}
                </Select>
            </div>
            {filtered.length === 0 ? (
                <EmptyState
                    icon={SearchX}
                    message="Produk tidak ditemukan"
                    description="Coba kata kunci atau kategori lain."
                    action={<Button onClick={() => setParams({}, { replace: true })}>Hapus filter</Button>}
                />
            ) : (
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {filtered.map((product) => (
                        <li key={product.id} className="rounded-xl border border-gray-200 bg-white p-3 dark:border-gray-800 dark:bg-gray-900">
                            <Link to={`/products/${product.id}`} state={{ search: params.toString() }} className="block">
                                <img src={product.imageUrl} alt={product.name} loading="lazy" className="aspect-square w-full object-contain" />
                                <h2 className="mt-2 line-clamp-2 text-sm font-medium">{product.name}</h2>
                                <p className="mt-1 font-bold text-brand-600 dark:text-brand-400">{formatRupiah(product.price)}</p>
                            </Link>
                        </li>
                    ))}
                </ul >

            )}
        </>
    )
}