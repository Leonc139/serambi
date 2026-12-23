import { useToast } from "@/components/ui/toast/useToast";
import { useCreateProduct } from "@/features/products/hooks/useCreateProduct";
import ProductForm from "@/features/products/ProductForm";
import { useNavigate } from "react-router";

export default function AdminProductNewPage() {
    const { mutate, isPending, error } = useCreateProduct();
    const { toast } = useToast();
    const navigate = useNavigate();

    return (
        <>
            <h1 className="mb-4 text-lg font-bold">Tambah produk</h1>
            <ProductForm
                submitLabel="Simpan produk"
                isPending={isPending}
                errorMessage={error?.message}
                onSubmit={(data) =>
                    mutate(data, {
                        onSuccess: () => {
                            toast("Produk ditambahkan")
                            navigate("/admin/products")
                        }
                    })
                }
            />
        </>
    )
}