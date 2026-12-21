import { buttonClasses } from "@/components/ui/button/buttonClasses";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import LoadingState from "@/components/ui/LoadingState";
import { useOrders } from "@/features/orders/hooks/useOrders"
import { formatRupiah } from "@/lib/format";
import { Link } from "react-router";

export default function OrderListPage() {
    // TODO 1: ambil data dengan hook riwayat
    const { data: orders = [], isPending, error } = useOrders();

    // TODO 2: loading, error, dan daftar kosong (pakai EmptyState)
    if (isPending) return <LoadingState />
    if (error) return <ErrorState message={error.message} />
    if (orders.length === 0) return (
        <EmptyState
            message="Belum ada pesanan"
            description="Pesananmu akan muncul di sini."
            action={<Link to="/" className={buttonClasses("primary", "inline-block")}>Mulai belanja</Link>}
        />
    )

    return (
        <>
            <h1 className="mb-4 text-xl font-bold">Riwayat pesanan</h1>
            <ul className="space-y-3">
                {orders.map((order) => (
                    <li key={order.id}>
                        <Link to={`/orders/${order.id}`} className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
                            <div>
                                <p className="font-medium">Pesanan #{order.id}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {new Date(order.createdAt).toLocaleDateString("id-ID", { dateStyle: "long" })}
                                </p>
                            </div>
                            <p className="font-bold text-brand-600 dark:text-brand-400">{formatRupiah(order.total)}</p>
                        </Link>
                    </li>
                ))}
            </ul>
        </>
    )
}