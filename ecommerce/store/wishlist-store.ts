import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"
import type { Product } from "@/types"

interface WishlistState {
  items: Product[]
  addItem: (product: Product) => void
  removeItem: (productId: string) => void
  isInWishlist: (productId: string) => boolean
  clearWishlist: () => void
}

export function createWishlistStore(userId: string) {
  return create<WishlistState>()(
    persist(
      (set, get) => ({
        items: [],

        addItem: (product) => {
          set((state) => {
            if (state.items.find((p) => p.id === product.id)) return state
            return { items: [...state.items, product] }
          })
        },

        removeItem: (productId) => {
          set((state) => ({
            items: state.items.filter((p) => p.id !== productId),
          }))
        },

        isInWishlist: (productId) => {
          return get().items.some((p) => p.id === productId)
        },

        clearWishlist: () => set({ items: [] }),
      }),
      {
        name: `wishlist-${userId}`,
        storage: createJSONStorage(() => localStorage),
      }
    )
  )
}

export type WishlistStore = ReturnType<typeof createWishlistStore>
