import Button from "@/components/ui/button/Button";
import { buttonClasses } from "@/components/ui/button/buttonClasses";
import DateDialog from "@/components/ui/DateDialog";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import Input from "@/components/ui/Input";
import LoadingState from "@/components/ui/LoadingState";
import { useOrders } from "@/features/orders/hooks/useOrders"
import { displayDate, formatDate } from "@/lib/date";
import { formatRupiah } from "@/lib/format";
import { useQueryParam } from "@/lib/useQueryParams";
import { CalendarDays, SearchX, X } from "lucide-react";
import { useState } from "react";
import { Link, useSearchParams } from "react-router";

export default function OrderListPage() {
    const { data: orders = [], isPending, error } = useOrders();
    const [params, setParams] = useSearchParams()
    const [filterOpen, setFilterOpen] = useState(false)
    const [q, setQuery] = useQueryParam("q")
    const dari = params.get("dari") ?? ""
    const sampai = params.get("sampai") ?? ""

    if (isPending) return <LoadingState />
    if (error) return <ErrorState message={error.message} />
    if (orders.length === 0) return (
        <EmptyState
            message="Belum ada pesanan"
            description="Pesananmu akan muncul di sini."
            action={<Link to="/" className={buttonClasses("primary", "inline-block")}>Mulai belanja</Link>}
        />
    )

    // "#12" atau "12" sama-sama dianggap nomor pesanan
    const keyword = q.trim().replace(/^#/, "")
    const hasDate = dari !== "" || sampai !== ""
    const dateLabel = dari && sampai
        ? `${displayDate(dari)} – ${displayDate(sampai)}`
        : dari ? `Mulai ${displayDate(dari)}` : `Sampai ${displayDate(sampai)}`

    const filtered = orders.filter((order) => {
        // tanggal pesanan dalam waktu lokal, format "2026-12-25", jadi bisa dibandingkan sebagai teks
        const date = formatDate(new Date(order.createdAt))

        return String(order.id).includes(keyword)
            && (!dari || date >= dari)
            && (!sampai || date <= sampai)
    })

    function applyDates(from: string, to: string) {
        setParams((prev) => {
            if (from) prev.set("dari", from)
            else prev.delete("dari")
            if (to) prev.set("sampai", to)
            else prev.delete("sampai")
            return prev
        }, { replace: true })
        setFilterOpen(false)
    }

    return (
        <>
            <h1 className="mb-4 text-xl font-bold">Riwayat pesanan</h1>

            <div className="mb-4 flex flex-col gap-3">
                <div className="flex gap-2">
                    <Input
                        type="search"
                        inputMode="numeric"
                        aria-label="Cari nomor pesanan"
                        placeholder="Cari nomor pesanan..."
                        value={q}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    <Button variant="secondary" onClick={() => setFilterOpen(true)} className="flex shrink-0 items-center gap-2">
                        <CalendarDays aria-hidden="true" className="size-4" />
                        Tanggal
                        {hasDate && <span aria-hidden="true" className="size-2 rounded-full bg-accent-500" />}
                    </Button>
                </div>

                {hasDate && (
                    <button
                        type="button"
                        onClick={() => applyDates("", "")}
                        aria-label={`Hapus filter tanggal: ${dateLabel}`}
                        className="flex cursor-pointer items-center gap-1 self-start rounded-full bg-brand-50 px-3 py-1 text-sm text-brand-700 dark:bg-brand-950 dark:text-brand-300"
                    >
                        {dateLabel}
                        <X aria-hidden="true" className="size-4" />
                    </button>
                )}
            </div>

            {filtered.length === 0 ? (
                <EmptyState
                    icon={SearchX}
                    message="Pesanan tidak ditemukan"
                    description="Coba ubah nomor pesanan atau rentang tanggalnya."
                    action={<Button onClick={() => setParams({}, { replace: true })}>Hapus filter</Button>}
                />
            ) : (
                <ul className="space-y-3">
                    {filtered.map((order) => (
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
            )}

            <DateDialog
                open={filterOpen}
                title="Filter tanggal"
                mode="range"
                from={dari}
                to={sampai}
                onApply={applyDates}
                onClose={() => setFilterOpen(false)}
            />
        </>
    )
}