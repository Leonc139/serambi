import { categorySchema, productListSchema, productSchema, type Category, type Product, type ProductInput, type ProductList, type ProductListParams } from "@/features/products/schema";
import { errorMessage, request } from "@/lib/request";
import * as z from "zod";

const categoriesSchema = z.array(categorySchema)

const PRODUCT_URL = `${import.meta.env.VITE_API_URL}/products`
const CATEGORIES_URL = `${import.meta.env.VITE_API_URL}/categories`

export async function getProducts(params: ProductListParams = {}): Promise<ProductList> {
    if (params.ids && params.ids.length === 0) return { products: [], total: 0 }

    const search = new URLSearchParams()

    if (params.q) search.set("q", params.q)
    if (params.category) search.set("category", String(params.category))
    if (params.limit) search.set("limit", String(params.limit))
    if (params.skip) search.set("skip", String(params.skip))
    if (params.ids) search.set("ids", params.ids.join(","))

    const query = search.toString()
    const response = await request(query ? `${PRODUCT_URL}?${query}` : PRODUCT_URL)

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal mengambil produk"))

    const data = await response.json()
    return productListSchema.parse(data)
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

export async function createProduct(input: ProductInput): Promise<Product> {
    const response = await request(PRODUCT_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(input)
    })

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal menambah produk"))

    const data = await response.json()
    return productSchema.parse(data)
}

export async function updateProduct(id: number, input: ProductInput): Promise<Product> {
    const response = await request(`${PRODUCT_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(input)
    })

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal mengubah produk"))

    const data = await response.json()
    return productSchema.parse(data)
}

export async function deleteProduct(id: number): Promise<void> {
    const response = await request(`${PRODUCT_URL}/${id}`, {
        method: "DELETE"
    })

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal menghapus produk"))
}