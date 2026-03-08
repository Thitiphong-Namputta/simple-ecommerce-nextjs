"use client"

import { createContext, useContext, useRef, useEffect } from "react"
import { useSession } from "next-auth/react"
import { createCartStore, type CartStore } from "@/store/cart-store"

const CartContext = createContext<CartStore | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession()
  const userId = session?.user?.id ?? "guest"
  const storeRef = useRef<CartStore | null>(null)
  const prevUserIdRef = useRef<string>(userId)

  if (!storeRef.current || prevUserIdRef.current !== userId) {
    storeRef.current = createCartStore(userId)
    prevUserIdRef.current = userId
  }

  return (
    <CartContext.Provider value={storeRef.current}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const store = useContext(CartContext)
  if (!store) throw new Error("useCart must be used within CartProvider")
  return store
}
