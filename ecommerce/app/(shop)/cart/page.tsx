"use client"

import Link from "next/link"
import { ShoppingCart, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useCart } from "@/components/cart/CartProvider"
import CartItem from "@/components/cart/CartItem"
import CartSummary from "@/components/cart/CartSummary"

export default function CartPage() {
  const store = useCart()
  const items = store((s) => s.items)
  const clearCart = store((s) => s.clearCart)

  return (
    <div>
      <div className="mb-6 flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild className="-ml-2 gap-1">
          <Link href="/products">
            <ArrowLeft className="h-4 w-4" />
            ช้อปต่อ
          </Link>
        </Button>
        <h1 className="text-3xl font-bold">ตะกร้าสินค้า</h1>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart items */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-3">
                <CardTitle className="text-lg">
                  รายการสินค้า ({items.length} รายการ)
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-destructive"
                  onClick={clearCart}
                >
                  ล้างทั้งหมด
                </Button>
              </CardHeader>
              <CardContent>
                <div className="divide-y">
                  {items.map((item) => (
                    <CartItem key={item.product.id} item={item} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order summary */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">สรุปคำสั่งซื้อ</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <CartSummary />
                <Separator />
                <Button className="w-full" size="lg">
                  ดำเนินการชำระเงิน
                </Button>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/products">ช้อปต่อ</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
