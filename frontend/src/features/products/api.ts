import { categorySchema, productSchema, type Category, type Product } from "@/features/products/schema";
import { errorMessage, request } from "@/lib/request";
import * as z from "zod";

const productsSchema = z.array(productSchema)
const categoriesSchema = z.array(categorySchema)

const PRODUCT_URL = `${import.meta.env.VITE_API_URL}/products`
const CATEGORIES_URL = `${import.meta.env.VITE_API_URL}/categories`

export async function getProducts(): Promise<Product[]> {
    const response = await request(PRODUCT_URL)

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal mengambil produk"))

    const data = await response.json()
    return productsSchema.parse(data)
}

export async function getCategories(): Promise<Category[]> {
    const response = await request(CATEGORIES_URL)

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal mengambil kategori"))

    const data = await response.json()
    return categoriesSchema.parse(data)
}

export async function getDetailProduct(id: string): Promise<Product> {
    const response = await request(`${PRODUCT_URL}/${id}`)

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal mengambil detail produk"))

    const data = await response.json()
    return productSchema.parse(data)
}