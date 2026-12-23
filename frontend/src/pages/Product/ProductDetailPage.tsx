import { buttonClasses } from "@/components/ui/button/buttonClasses"
import ErrorState from "@/components/ui/ErrorState"
import LoadingState from "@/components/ui/LoadingState"
import { useMe } from "@/features/auth/hooks/useMe"
import AddToCartButton from "@/features/cart/AddToCartButton"
import { useDetailProduct } from "@/features/products/hooks/useDetailProduct"
import { formatRupiah } from "@/lib/format"
import { ArrowLeft } from "lucide-react"
import { Link, useLocation, useParams } from "react-router"

export default function ProductDetailPage() {
    const { id = "" } = useParams()
    const location = useLocation()
    const { data: product, isPending, error } = useDetailProduct(id)
    const { data: user } = useMe()
    const isAdmin = user?.role === "admin"

    if (isPending) return <LoadingState />
    if (error) return <ErrorState message={error.message} />

    return (
        <>
            <Link to={location.state?.from ?? { pathname: "/", search: location.state?.search }} className="mb-4 inline-flex items-center gap-1 text-sm text-brand-600 dark:text-brand-400">
                <ArrowLeft aria-hidden="true" className="size-4" />
                Kembali
            </Link>

            <div className="grid gap-4 sm:grid-cols-2">
                <img src={product.imageUrl} alt={product.name} className="aspect-square w-full rounded-xl bg-white object-contain dark:bg-gray-900" />
                <div>
                    <h1 className="text-xl font-bold">{product.name}</h1>
                    
                    <p className="mt-2 text-2xl font-bold text-brand-600 dark:text-brand-400">{formatRupiah(product.price)}</p>

                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        {product.stock > 0 ? `Stok: ${product.stock}` : "Stok habis"}
                    </p>

                    {isAdmin ? (
                        <Link
                            to={`/admin/products/${product.id}/edit`}
                            className={buttonClasses("secondary", "mt-4 block w-full text-center")}
                        >
                            Ubah produk
                        </Link>
                    ) : (
                        <AddToCartButton product={product} />
                    )}

                    <p className="mt-4 text-sm leading-relaxed">{product.description}</p>
                </div>
            </div>
        </>
    )
}