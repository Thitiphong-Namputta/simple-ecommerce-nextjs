"use client"

import Link from "next/link"
import { ShoppingCart } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useCart } from "./CartProvider"
import CartItem from "./CartItem"
import CartSummary from "./CartSummary"

interface CartDrawerProps {
  open: boolean
  onClose: () => void
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const store = useCart()
  const items = store((s) => s.items)
  const clearCart = store((s) => s.clearCart)

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent side="right" className="flex flex-col w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            ตะกร้าสินค้า
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
            <ShoppingCart className="h-16 w-16 text-muted-foreground" />
            <div>
              <p className="font-medium">ตะกร้าว่างเปล่า</p>
              <p className="text-sm text-muted-foreground">เพิ่มสินค้าเพื่อเริ่มช้อปปิ้ง</p>
            </div>
            <Button asChild onClick={onClose}>
              <Link href="/products">ดูสินค้า</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto">
              <div className="divide-y">
                {items.map((item) => (
                  <CartItem key={item.product.id} item={item} />
                ))}
              </div>
            </div>

            <div className="border-t pt-4 space-y-4">
              <CartSummary />
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={clearCart}
                >
                  ล้างตะกร้า
                </Button>
                <Button asChild className="flex-1" onClick={onClose}>
                  <Link href="/cart">ดูตะกร้า</Link>
                </Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
