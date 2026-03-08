"use client"

import { ShoppingCart } from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { useCart } from "./CartProvider"
import { getItemCount } from "@/store/cart-store"

export default function CartIcon() {
  const store = useCart()
  const items = store((s) => s.items)
  const itemCount = getItemCount(items)

  return (
    <Link
      href="/cart"
      className="relative inline-flex items-center justify-center w-9 h-9 hover:bg-accent rounded-md transition-colors"
      aria-label={`Cart (${itemCount} items)`}
    >
      <ShoppingCart className="h-5 w-5" />
      {itemCount > 0 && (
        <Badge
          variant="destructive"
          className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
        >
          {itemCount > 99 ? "99+" : itemCount}
        </Badge>
      )}
    </Link>
  )
}
