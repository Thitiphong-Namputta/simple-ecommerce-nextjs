"use client"

import { createContext, useContext, useMemo } from "react"
import { useSession } from "next-auth/react"
import { createWishlistStore, type WishlistStore } from "@/store/wishlist-store"

const WishlistContext = createContext<WishlistStore | null>(null)

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession()
  const userId = session?.user?.id ?? "guest"
  const store = useMemo(() => createWishlistStore(userId), [userId])

  return (
    <WishlistContext.Provider value={store}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const store = useContext(WishlistContext)
  if (!store) throw new Error("useWishlist must be used within WishlistProvider")
  return store
}
