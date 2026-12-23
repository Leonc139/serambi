import Button from "@/components/ui/button/Button";
import { buttonClasses } from "@/components/ui/button/buttonClasses";
import ErrorState from "@/components/ui/ErrorState";
import FormAlert from "@/components/ui/FormAlert";
import FormField from "@/components/ui/FormField";
import Input from "@/components/ui/Input";
import LoadingState from "@/components/ui/LoadingState";
import RupiahInput from "@/components/ui/RupiahInput";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import { useCategories } from "@/features/products/hooks/useCategories";
import { productInputSchema, type ProductInput } from "@/features/products/schema"
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Link } from "react-router";

type ProductFormProps = {
    defaultValues?: ProductInput | undefined;
    submitLabel: string;
    isPending: boolean;
    errorMessage?: string | undefined;
    onSubmit: (data: ProductInput) => void;
}

export default function ProductForm({
    defaultValues,
    submitLabel,
    isPending,
    errorMessage,
    onSubmit
}: ProductFormProps) {
    const {
        register,
        control,
        handleSubmit,
        formState: { errors }
    } = useForm<ProductInput>({
        resolver: zodResolver(productInputSchema),
        defaultValues
    });

    const { data: categories, isPending: loadingCategories, error } = useCategories();

    if (loadingCategories) return <LoadingState />
    if (error) return <ErrorState message={error.message} />

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900"
        >
            <FormField label="Nama produk" error={errors.name?.message}>
                {(fieldProps) => <Input {...fieldProps} {...register("name")} />}
            </FormField>

            <FormField label="Deskripsi" error={errors.description?.message}>
                {(fieldProps) => <Textarea rows={4} {...fieldProps} {...register("description")} />}
            </FormField>

            <div className="grid gap-4 sm:grid-cols-2">
                <Controller
                    control={control}
                    name="price"
                    render={({ field }) => (
                        <FormField label="Harga (Rp)" error={errors.price?.message}>
                            {(fieldProps) => <RupiahInput {...fieldProps} {...field} />}
                        </FormField>
                    )}
                />

                <FormField label="Stok" error={errors.stock?.message}>
                    {(fieldProps) => <Input type="number" inputMode="numeric" min={0} {...fieldProps} {...register("stock", { valueAsNumber: true })} />}
                </FormField>
            </div>

            <FormField label="Kategori" error={errors.categoryId?.message}>
                {(fieldProps) => (
                    <Select {...fieldProps} {...register("categoryId", { valueAsNumber: true })}>
                        <option value="">Pilih kategori</option>
                        {categories.map((category) => (
                            <option key={category.id} value={category.id}>{category.name}</option>
                        ))}
                    </Select>
                )}
            </FormField>

            <FormField label="URL gambar" error={errors.imageUrl?.message}>
                {(fieldProps) => <Input type="url" placeholder="https://..." {...fieldProps} {...register("imageUrl")} />}
            </FormField>

            {errorMessage && <FormAlert>{errorMessage}</FormAlert>}

            <div className="flex justify-end gap-2">
                <Link to="/admin/products" className={buttonClasses("secondary")}>Batal</Link>
                <Button type="submit" disabled={isPending}>
                    {isPending ? "Menyimpan..." : submitLabel}
                </Button>
            </div>
        </form>
    )
}