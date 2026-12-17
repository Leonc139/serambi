import { productSchema, type Product } from "@/features/products/schema";
import { errorMessage, request } from "@/lib/request";
import * as z from "zod";

const productsSchema = z.array(productSchema)

const PRODUCT_URL = `${import.meta.env.VITE_API_URL}/products`

export async function getProducts(): Promise<Product[]> {
    const response = await request(PRODUCT_URL)

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal mengambil produk"))

    const data = await response.json()
    return productsSchema.parse(data)
}