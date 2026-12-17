import { create } from "zustand"
import { persist } from 'zustand/middleware'

export type CartItem = { productId: number, quantity: number }

type CartState = {
    items: CartItem[]
    add: (productId: number) => void
}

export const useCart = create<CartState>()(
    // disimpan otomatis ke localStorage
    persist(
        (set) => ({
            items: [],
            add: (productId) => set((state) => {
                // apakah prduk sudah ada dikeranjang
                const exists = state.items.some((item) => item.productId === productId)

                return {
                    items: exists
                        ? state.items.map((item) => item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item) // sudah ada qty bertambah 1
                        : [...state.items, { productId, quantity: 1 }] // menyalin barang lama, tambah barang abru dibelakang
                }
            }),
        }),
        {
            name: 'serambi-cart', // name of the item in the storage (must be unique)
        },
    ),
)


