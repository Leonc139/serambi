import Button from "@/components/ui/button/Button";
import ErrorState from "@/components/ui/ErrorState";
import FormAlert from "@/components/ui/FormAlert";
import FormField from "@/components/ui/FormField";
import Input from "@/components/ui/Input";
import LoadingState from "@/components/ui/LoadingState";
import Textarea from "@/components/ui/Textarea";
import { useToast } from "@/components/ui/toast/useToast";
import { useCart } from "@/features/cart/store";
import { useCreateOrder } from "@/features/orders/hooks/useCreateOrder";
import { checkoutFormSchema, type CheckoutForm } from "@/features/orders/schema";
import { useProducts } from "@/features/products/hooks/useProducts";
import { formatRupiah } from "@/lib/format";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, Navigate, useNavigate } from "react-router";

const card = "rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900"

export default function CheckoutPage() {
    // TODO 1: ambil items dari keranjang dan data produk (contek CartPage)
    const items = useCart((state) => state.items);
    const ids = items.map((item) => item.productId);
    const { data, isPending, error } = useProducts({ ids, limit: 100 });


    // TODO 2: useForm dengan zodResolver (contek LoginPage)
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<CheckoutForm>({
        resolver: zodResolver(checkoutFormSchema),
        defaultValues: { recipient: "", phone: "", address: "" }
    });

    // TODO 3: useCreateOrder, useToast, useNavigate
    const { mutate, isPending: isOrdering, error: orderError, isIdle } = useCreateOrder();
    const { toast } = useToast();
    const navigate = useNavigate();

    // TODO 4: onSubmit: kirim isian form + items.
    //         Kalau berhasil: toast, lalu pindah ke "/"
    const onSubmit = (data: CheckoutForm) => {
        mutate({ ...data, items }, {
            onSuccess: (order) => {
                toast("Pesanan berhasil dibuat")
                navigate(`/orders/${order.id}`)
            }
        });
    };

    // TODO 5: loading, error, dan keranjang kosong
    if (isPending) return <LoadingState />
    if (error) return <ErrorState message={error.message} />

    // TODO 6: gabungkan jadi `lines`, lalu hitung `total` (contek CartPage)
    const lines = items.flatMap((item) => {
        const product = data.products.find((p) => p.id === item.productId)
        return product ? [{ product, quantity: item.quantity }] : []
    });

    if (lines.length === 0 && isIdle) return <Navigate to="/cart" replace />

    const total = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);

    return (
        <>
            <Link to="/cart" className="mb-4 inline-block text-sm text-brand-600 dark:text-brand-400">← Kembali ke keranjang</Link>
            <h1 className="mb-4 text-xl font-bold">Checkout</h1>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="grid items-start gap-4 pb-24 sm:grid-cols-2 sm:pb-0"
            >
                <section className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
                    <h2 className="font-semibold">Alamat pengiriman</h2>
                    {/* TODO 7: tiga FormField: nama (Input), telepon (Input type="tel"), alamat (Textarea) */}
                    <FormField label="Nama penerima" error={errors.recipient?.message}>
                        {(fieldProps) => <Input autoComplete="name" {...fieldProps} {...register("recipient")} />}
                    </FormField>

                    <FormField label="Nomor telepon" error={errors.phone?.message}>
                        {(fieldProps) => <Input type="tel" autoComplete="tel" {...fieldProps} {...register("phone")} />}
                    </FormField>

                    <FormField label="Alamat lengkap" error={errors.address?.message}>
                        {(fieldProps) => <Textarea rows={3} autoComplete="street-address" {...fieldProps} {...register("address")} />}
                    </FormField>
                </section>

                <section className={`${card} order-first flex flex-col gap-3 sm:order-0`}>
                    <h2 className="font-semibold">Ringkasan</h2>
                    <ul className="space-y-2 text-sm">
                        {lines.map(({ product, quantity }) => (
                            <li key={product.id} className="flex justify-between gap-3">
                                <span>{quantity} × {product.name}</span>
                                <span className="shrink-0">{formatRupiah(product.price * quantity)}</span>
                            </li>
                        ))}
                    </ul>

                    {/* HP: menempel di dasar layar. Layar lebar: bagian dari kotak ringkasan */}
                    <div className="fixed inset-x-0 bottom-0 z-10 border-t border-gray-200 bg-white px-4 py-3 sm:static sm:px-0 sm:pb-0 dark:border-gray-800 dark:bg-gray-900">
                        {orderError && <div className="mb-2"><FormAlert>{orderError.message}</FormAlert></div>}

                        <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-stretch">
                            <div className="sm:flex sm:justify-between">
                                <p className="text-sm text-gray-500 sm:text-base sm:font-bold dark:text-gray-400">Total</p>
                                <p className="text-lg font-bold text-brand-600 dark:text-brand-400">{formatRupiah(total)}</p>
                            </div>
                            <Button type="submit" variant="accent" disabled={isOrdering}>
                                {isOrdering ? "Memproses..." : "Buat pesanan"}
                            </Button>
                        </div>
                    </div>
                </section>
            </form>
        </>
    )
}