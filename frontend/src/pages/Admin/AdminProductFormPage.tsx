import ErrorState from "@/components/ui/ErrorState";
import LoadingState from "@/components/ui/LoadingState";
import { useToast } from "@/components/ui/toast/useToast";
import { useCreateProduct } from "@/features/products/hooks/useCreateProduct";
import { useDetailProduct } from "@/features/products/hooks/useDetailProduct";
import { useUpdateProduct } from "@/features/products/hooks/useUpdateProduct";
import ProductForm from "@/features/products/ProductForm";
import type { ProductInput } from "@/features/products/schema";
import { useNavigate, useParams } from "react-router";

export default function AdminProductFormPage() {
    const { id } = useParams();
    const isEdit = id !== undefined;

    const { data: product, isLoading, error } = useDetailProduct(id);
    const create = useCreateProduct();
    const update = useUpdateProduct();
    const { toast } = useToast();
    const navigate = useNavigate();

    if (isLoading) return <LoadingState />
    if (error) return <ErrorState message={error.message} />

    const mutation = isEdit ? update : create;

    function handleSubmit(data: ProductInput) {
        const onSuccess = () => {
            toast(isEdit ? "Produk diperbarui" : "Produk ditambahkan")
            navigate("/admin/products")
        }

        if (product) update.mutate({ id: product.id, input: data }, { onSuccess })
        else create.mutate(data, { onSuccess })
    }

    return (
        <>
            <h1 className="mb-4 text-xl font-bold">{isEdit ? "Ubah produk" : "Tambah produk"}</h1>
            <ProductForm
                key={id ?? "new"}
                defaultValues={product}
                submitLabel="Simpan"
                isPending={mutation.isPending}
                errorMessage={mutation.error?.message}
                onSubmit={handleSubmit}
            />
        </>
    )
}