import ErrorState from "@/components/ui/ErrorState";
import LoadingState from "@/components/ui/LoadingState";
import { useToast } from "@/components/ui/toast/useToast";
import { useCreateProduct } from "@/features/products/hooks/useCreateProduct";
import { useDetailProduct } from "@/features/products/hooks/useDetailProduct";
import { useUpdateProduct } from "@/features/products/hooks/useUpdateProduct";
import ProductForm from "@/features/products/ProductForm";
import type { ProductInput } from "@/features/products/schema";
import { useLocation, useNavigate, useParams } from "react-router";

export default function AdminProductFormPage() {
    const { id } = useParams();
    const isEdit = id !== undefined;

    const { data: product, isLoading, error } = useDetailProduct(id);
    const create = useCreateProduct();
    const update = useUpdateProduct();
    const { toast } = useToast();
    const navigate = useNavigate();
    const location = useLocation();

    if (isLoading) return <LoadingState />
    if (error) return <ErrorState message={error.message} />

    const mutation = isEdit ? update : create;

    // kembali ke halaman sebelumnya; kalau form dibuka langsung, ke daftar produk
    function goBack() {
        if (location.key === "default") navigate("/admin/products")
        else navigate(-1)
    }

    function handleSubmit(data: ProductInput) {
        const onSuccess = () => {
            toast(isEdit ? "Produk diperbarui" : "Produk ditambahkan")
            goBack()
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
                onCancel={goBack}
            />
        </>
    )
}