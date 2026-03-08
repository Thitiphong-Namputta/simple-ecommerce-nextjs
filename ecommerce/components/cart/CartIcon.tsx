"use client"

import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "./CartProvider"
import CartDrawer from "./CartDrawer"
import { useState } from "react"
import { getItemCount } from "@/store/cart-store"

export default function CartIcon() {
  const [open, setOpen] = useState(false)
  const store = useCart()
  const items = store((s) => s.items)
  const itemCount = getItemCount(items)

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="relative"
        onClick={() => setOpen(true)}
        aria-label={`ตะกร้าสินค้า (${itemCount} รายการ)`}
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
      </Button>
      <CartDrawer open={open} onClose={() => setOpen(false)} />
    </>
  )
}
