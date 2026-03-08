"use client"

import { Separator } from "@/components/ui/separator"
import { useCart } from "./CartProvider"
import { getSubtotal, TAX_RATE } from "@/store/cart-store"

export default function CartSummary() {
  const store = useCart()
  const items = store((s) => s.items)

  const subtotalCents = getSubtotal(items)
  const subtotal = subtotalCents / 100
  const tax = subtotal * TAX_RATE
  const total = subtotal + tax

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">ราคาสินค้า</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">ภาษี (8%)</span>
        <span>${tax.toFixed(2)}</span>
      </div>
      <Separator />
      <div className="flex justify-between font-semibold">
        <span>รวมทั้งหมด</span>
        <span>${total.toFixed(2)}</span>
      </div>
    </div>
  )
}
