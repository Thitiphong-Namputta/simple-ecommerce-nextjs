"use client"

import { createContext, useContext, useMemo } from "react"
import { useSession } from "next-auth/react"
import { createCartStore, type CartStore } from "@/store/cart-store"

const CartContext = createContext<CartStore | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession()
  const userId = session?.user?.id ?? "guest"
  const store = useMemo(() => createCartStore(userId), [userId])

  return (
    <CartContext.Provider value={store}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const store = useContext(CartContext)
  if (!store) throw new Error("useCart must be used within CartProvider")
  return store
}
