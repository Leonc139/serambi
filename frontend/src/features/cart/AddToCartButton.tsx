import Button from "@/components/ui/button/Button";
import { useToast } from "@/components/ui/toast/useToast";
import { useCart } from "@/features/cart/store";
import type { Product } from "@/features/products/schema";

export default function AddToCartButton({ product }: { product: Product }) {
    const add = useCart((state) => state.add)

    // produk ini sudah berapa banyak di keranjang
    const inCart = useCart((state) => state.items.find((item) => item.productId === product.id)?.quantity ?? 0)

    const { toast } = useToast()

    function handleClick() {
        add(product.id)
        toast("Masuk ke keranjang")
    }

    return (
        <Button variant="accent" className="mt-4 w-full" disabled={inCart >= product.stock} onClick={handleClick}>
            {product.stock === 0 ? "Stock habis" : "Tambah ke keranjang"}
        </Button>
    )
}