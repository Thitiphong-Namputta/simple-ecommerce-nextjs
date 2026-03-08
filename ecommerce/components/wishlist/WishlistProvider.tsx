"use client"

import { createContext, useContext, useRef } from "react"
import { useSession } from "next-auth/react"
import { createWishlistStore, type WishlistStore } from "@/store/wishlist-store"

const WishlistContext = createContext<WishlistStore | null>(null)

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession()
  const userId = session?.user?.id ?? "guest"
  const storeRef = useRef<WishlistStore | null>(null)
  const prevUserIdRef = useRef<string>(userId)

  if (!storeRef.current || prevUserIdRef.current !== userId) {
    storeRef.current = createWishlistStore(userId)
    prevUserIdRef.current = userId
  }

  return (
    <WishlistContext.Provider value={storeRef.current}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const store = useContext(WishlistContext)
  if (!store) throw new Error("useWishlist must be used within WishlistProvider")
  return store
}
