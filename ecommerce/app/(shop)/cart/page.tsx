"use client"

import Image from "next/image"
import Link from "next/link"
import { ShoppingCart, Minus, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { useCart } from "@/components/cart/CartProvider"
import { getSubtotal, TAX_RATE } from "@/store/cart-store"

export default function CartPage() {
  const store = useCart()
  const items = store((s) => s.items)
  const clearCart = store((s) => s.clearCart)
  const updateQuantity = store((s) => s.updateQuantity)
  const removeItem = store((s) => s.removeItem)

  const subtotalCents = getSubtotal(items)
  const subtotal = subtotalCents / 100
  const tax = subtotal * TAX_RATE
  const total = subtotal + tax

  return (
    <div className="max-w-6xl mx-auto">
      {/* Breadcrumb */}
      <p className="text-sm text-muted-foreground mb-6">
        <Link href="/" className="hover:text-primary transition-colors">หน้าแรก</Link>
        <span className="mx-2">/</span>
        <span className="font-medium text-foreground">ตะกร้าสินค้า</span>
      </p>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
          <ShoppingCart className="h-20 w-20 text-muted-foreground" />
          <div>
            <p className="text-xl font-medium">ตะกร้าว่างเปล่า</p>
            <p className="text-muted-foreground">เพิ่มสินค้าเพื่อเริ่มช้อปปิ้ง</p>
          </div>
          <Button asChild>
            <Link href="/products">ดูสินค้าทั้งหมด</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Cart table */}
          <div className="lg:col-span-2 space-y-4">
            {/* Table header */}
            <div className="hidden sm:grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 py-3 border-b text-sm font-medium text-muted-foreground">
              <span>สินค้า</span>
              <span className="text-center">ราคา</span>
              <span className="text-center">จำนวน</span>
              <span className="text-center">ราคารวม</span>
              <span></span>
            </div>

            {/* Table rows */}
            {items.map((item) => {
              const price = (item.product.price / 100).toFixed(2)
              const lineTotal = ((item.product.price * item.quantity) / 100).toFixed(2)
              return (
                <div
                  key={item.product.id}
                  className="grid grid-cols-1 sm:grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 items-center py-4 border-b"
                >
                  {/* Product */}
                  <div className="flex items-center gap-3">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md border bg-gray-50">
                      <Image src={item.product.image} alt={item.product.name} fill className="object-cover" unoptimized />
                    </div>
                    <div>
                      <p className="text-sm font-medium leading-tight">{item.product.name}</p>
                      <p className="text-xs text-muted-foreground">{item.product.category}</p>
                    </div>
                  </div>

                  {/* Price */}
                  <p className="text-sm text-center font-medium">${price}</p>

                  {/* Quantity */}
                  <div className="flex items-center justify-center gap-1 border rounded-md w-fit mx-auto">
                    <button
                      type="button"
                      title="ลดจำนวน"
                      className="px-2 py-1.5 hover:bg-gray-100 transition-colors"
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                    <button
                      type="button"
                      title="เพิ่มจำนวน"
                      className="px-2 py-1.5 hover:bg-gray-100 transition-colors"
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>

                  {/* Line total */}
                  <p className="text-sm text-center font-semibold text-primary">${lineTotal}</p>

                  {/* Remove */}
                  <button
                    type="button"
                    title="ลบสินค้า"
                    className="text-muted-foreground hover:text-destructive transition-colors mx-auto"
                    onClick={() => removeItem(item.product.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              )
            })}

            {/* Actions */}
            <div className="flex items-center justify-between pt-2">
              <Button variant="outline" asChild>
                <Link href="/products">← ช้อปต่อ</Link>
              </Button>
              <Button variant="outline" onClick={clearCart} className="text-muted-foreground">
                ล้างตะกร้า
              </Button>
            </div>

            {/* Coupon */}
            <div className="flex gap-2 pt-2">
              <Input placeholder="รหัสคูปอง" className="max-w-xs" />
              <Button variant="outline">ใช้คูปอง</Button>
            </div>
          </div>

          {/* Right: Order summary */}
          <div>
            <div className="border rounded-lg p-6 space-y-4">
              <h2 className="text-lg font-semibold">สรุปคำสั่งซื้อ</h2>
              <Separator />
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">ราคาสินค้า</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">ค่าจัดส่ง</span>
                  <span className="text-green-600 font-medium">ฟรี</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">ภาษี (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
              </div>
              <Separator />
              <div className="flex justify-between font-semibold text-base">
                <span>รวมทั้งหมด</span>
                <span className="text-primary">${total.toFixed(2)}</span>
              </div>
              <Button className="w-full" size="lg">
                ดำเนินการชำระเงิน
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
