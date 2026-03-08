"use client"

import Image from "next/image"
import { useState } from "react"
import { Minus, Plus, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { useCart } from "@/components/cart/CartProvider"
import type { Product } from "@/types"

interface ProductDetailProps {
  product: Product
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1)
  const store = useCart()
  const addItem = store((s) => s.addItem)

  const price = (product.price / 100).toFixed(2)

  const handleAddToCart = () => {
    addItem(product, quantity)
    setQuantity(1)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden rounded-lg border">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          unoptimized
        />
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-background/70 flex items-center justify-center">
            <Badge variant="secondary" className="text-base px-4 py-2">สินค้าหมด</Badge>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-col gap-4">
        <div>
          <Badge variant="outline" className="mb-2">{product.category}</Badge>
          <h1 className="text-2xl font-bold">{product.name}</h1>
        </div>

        <p className="text-3xl font-bold">${price}</p>

        <Separator />

        <p className="text-muted-foreground">{product.description}</p>

        <div className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">สต็อก:</span>
          {product.stock > 0 ? (
            <span className="text-green-600 font-medium">{product.stock} ชิ้น</span>
          ) : (
            <span className="text-destructive font-medium">หมด</span>
          )}
        </div>

        {product.stock > 0 && (
          <>
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground">จำนวน:</span>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus className="h-3 w-3" />
                </Button>
                <span className="w-8 text-center font-medium">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                >
                  <Plus className="h-3 w-3" />
                </Button>
              </div>
            </div>

            <Button className="gap-2" size="lg" onClick={handleAddToCart}>
              <ShoppingCart className="h-5 w-5" />
              เพิ่มในตะกร้า
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
