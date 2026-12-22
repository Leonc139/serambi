import ErrorState from "@/components/ui/ErrorState";
import LoadingState from "@/components/ui/LoadingState";
import { useDetailOrder } from "@/features/orders/hooks/useDetailOrder";
import { formatRupiah } from "@/lib/format";
import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router";

export default function OrderDetailPage() {
    // TODO 1: ambil id dari alamat, lalu data pesanan (contek ProductDetailPage)
    const { id = "" } = useParams()
    const { data: order, isPending, error } = useDetailOrder(id)

    // TODO 2: loading dan error
    if (isPending) return <LoadingState />
    if (error) return <ErrorState message={error.message} />

    return (
        <>
            <Link to="/orders" className="mb-4 inline-flex items-center gap-1 text-sm text-brand-600 dark:text-brand-400">
                <ArrowLeft aria-hidden="true" className="size-4" />
                Kembali ke riwayat
            </Link>

            <div className="mb-4 flex items-baseline justify-between gap-3">
                <h1 className="text-xl font-bold">Pesanan #{order.id}</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(order.createdAt).toLocaleDateString("id-ID", { dateStyle: "long" })}
                </p>
            </div>

            <section className="mb-4 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
                <h2 className="mb-2 font-semibold">Dikirim ke</h2>
                <p>{order.recipient} · {order.phone}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{order.address}</p>
            </section>

            <section className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
                <h2 className="mb-2 font-semibold">Barang</h2>
                <ul className="space-y-2 text-sm">
                    {order.items.map((item) => (
                        <li key={item.productId} className="flex justify-between gap-3">
                            <span>{item.name}</span>
                            <span className="shrink-0">{item.quantity} × {formatRupiah(item.price)}</span>
                        </li>
                    ))}
                </ul>
                <div className="mt-3 flex justify-between border-t border-gray-200 pt-3 font-bold dark:border-gray-800">
                    <span>Total</span>
                    <span className="text-brand-600 dark:text-brand-400">{formatRupiah(order.total)}</span>
                </div>
            </section>
        </>
    )
}