"use client"

import Image from "next/image"
import Link from "next/link"
import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { useCart } from "@/components/cart/CartProvider"
import type { Product } from "@/types"

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const store = useCart()
  const addItem = store((s) => s.addItem)

  const price = (product.price / 100).toFixed(2)

  return (
    <Card className="flex flex-col overflow-hidden group">
      <Link href={`/products/${product.id}`} className="relative block">
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            unoptimized
          />
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-background/70 flex items-center justify-center">
              <Badge variant="secondary">สินค้าหมด</Badge>
            </div>
          )}
        </div>
      </Link>

      <CardContent className="flex-1 p-4">
        <Badge variant="outline" className="text-xs mb-2">
          {product.category}
        </Badge>
        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold text-sm leading-tight hover:text-primary transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>
        <p className="mt-2 text-lg font-bold">${price}</p>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full gap-2"
          size="sm"
          onClick={() => addItem(product)}
          disabled={product.stock === 0}
        >
          <ShoppingCart className="h-4 w-4" />
          {product.stock === 0 ? "สินค้าหมด" : "เพิ่มในตะกร้า"}
        </Button>
      </CardFooter>
    </Card>
  )
}
