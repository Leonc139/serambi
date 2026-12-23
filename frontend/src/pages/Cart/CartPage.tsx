import { buttonClasses } from "@/components/ui/button/buttonClasses"
import EmptyState from "@/components/ui/EmptyState"
import ErrorState from "@/components/ui/ErrorState"
import Input from "@/components/ui/Input"
import LoadingState from "@/components/ui/LoadingState"
import { useCart } from "@/features/cart/store"
import { useProducts } from "@/features/products/hooks/useProducts"
import { formatRupiah } from "@/lib/format"
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react"
import { Link } from "react-router"

const stepButton = "flex size-8 cursor-pointer items-center justify-center rounded-md border border-gray-300 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-700 dark:hover:bg-gray-800"

export default function CartPage() {
    const items = useCart((state) => state.items)
    const setQuantity = useCart((state) => state.setQuantity)
    const remove = useCart((state) => state.remove)
    const ids = items.map((item) => item.productId)
    const { data, isPending, error } = useProducts({ ids, limit: 100 })

    if (isPending) return <LoadingState />
    if (error) return <ErrorState message={error.message} />

    // gabungkan isi keranjang (id + jumlah) dengan data produk (nama, harga, stok)
    const lines = items.flatMap((item) => {
        const product = data.products.find((p) => p.id === item.productId)
        return product ? [{ product, quantity: item.quantity }] : []
    })

    if (lines.length === 0) {
        return (
            <EmptyState
                icon={ShoppingCart}
                message="Keranjangmu masih kosong"
                description="Yuk, pilih produk yang kamu suka."
                action={<Link to="/" className={buttonClasses("primary", "inline-block")}>Mulai belanja</Link>}
            />
        )
    }

    const total = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0)

    return (
        <>
            <h1 className="mb-4 text-xl font-bold">Keranjang</h1>

            <ul className="space-y-3 pb-24">
                {lines.map(({ product, quantity }) => (
                    <li key={product.id} className="flex gap-3 rounded-xl border border-gray-200 bg-white p-3 dark:border-gray-800 dark:bg-gray-900">
                        <img src={product.imageUrl} alt="" className="size-20 shrink-0 object-contain" />

                        <div className="flex min-w-0 flex-1 flex-col">
                            <Link to={`/products/${product.id}`} className="line-clamp-2 text-sm font-medium">{product.name}</Link>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{formatRupiah(product.price)}</p>

                            <div className="mt-auto flex items-center gap-2 pt-2">
                                <button type="button" aria-label="Kurangi" disabled={quantity <= 1} onClick={() => setQuantity(product.id, quantity - 1)} className={stepButton}>
                                    <Minus aria-hidden="true" className="size-4" />
                                </button>
                                <div className="w-14">
                                    <Input
                                        type="number"
                                        min={1}
                                        max={product.stock}
                                        value={quantity}
                                        aria-label={`Jumlah ${product.name}`}
                                        onChange={(e) => {
                                            const value = Math.min(Math.max(Number(e.target.value), 1), product.stock)
                                            setQuantity(product.id, value)
                                        }}
                                        className="px-1 text-center text-sm"
                                    />
                                </div>
                                <button type="button" aria-label="Tambah" disabled={quantity >= product.stock} onClick={() => setQuantity(product.id, quantity + 1)} className={stepButton}>
                                    <Plus aria-hidden="true" className="size-4" />
                                </button>

                                <button type="button" aria-label={`Hapus ${product.name}`} onClick={() => remove(product.id)} className="ml-auto cursor-pointer p-1 text-red-600 dark:text-red-400">
                                    <Trash2 aria-hidden="true" className="size-5" />
                                </button>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>

            <div className="fixed inset-x-0 bottom-0 border-t border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
                <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-4 py-3">
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Total</p>
                        <p className="text-xl font-bold text-brand-600 dark:text-brand-400">{formatRupiah(total)}</p>
                    </div>
                    <Link to="/checkout" className={buttonClasses("accent")}>Checkout</Link>
                </div>
            </div>
        </>
    )
}