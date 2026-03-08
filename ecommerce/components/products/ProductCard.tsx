"use client"

import Image from "next/image"
import Link from "next/link"
import { Eye, Heart, ShoppingCart, Star } from "lucide-react"
import { useCart } from "@/components/cart/CartProvider"
import type { Product } from "@/types"

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const store = useCart()
  const addItem = store((s) => s.addItem)

  const price = (product.price / 100).toFixed(2)
  const originalPrice = product.originalPrice ? (product.originalPrice / 100).toFixed(2) : null

  return (
    <div className="group flex flex-col bg-white rounded-lg overflow-hidden border border-gray-100 hover:shadow-md transition-shadow">
      {/* Image area */}
      <div className="relative bg-gray-50">
        <Link href={`/products/${product.id}`} className="block">
          <div className="relative aspect-square overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              unoptimized
            />
            {product.stock === 0 && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <span className="bg-white text-black text-xs font-semibold px-3 py-1 rounded-full">
                  สินค้าหมด
                </span>
              </div>
            )}

            {/* Add To Cart overlay — appears on hover */}
            {product.stock > 0 && (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  addItem(product)
                }}
                className="absolute bottom-0 left-0 right-0 bg-black text-white text-sm font-medium py-2.5 flex items-center justify-center gap-2 translate-y-full group-hover:translate-y-0 transition-transform duration-200"
              >
                <ShoppingCart className="h-4 w-4" />
                Add To Cart
              </button>
            )}
          </div>
        </Link>

        {/* Badges top-left */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.discountPercent && (
            <span className="bg-primary text-white text-xs font-semibold px-2 py-0.5 rounded">
              -{product.discountPercent}%
            </span>
          )}
          {product.isNew && (
            <span className="bg-green-500 text-white text-xs font-semibold px-2 py-0.5 rounded">
              NEW
            </span>
          )}
        </div>

        {/* Action icons top-right */}
        <div className="absolute top-2 right-2 flex flex-col gap-1.5">
          <button
            type="button"
            title="เพิ่มในรายการโปรด"
            className="bg-white rounded-full p-1.5 shadow-sm hover:bg-primary hover:text-white transition-colors"
          >
            <Heart className="h-4 w-4" />
          </button>
          <Link
            href={`/products/${product.id}`}
            title="ดูสินค้า"
            className="bg-white rounded-full p-1.5 shadow-sm hover:bg-primary hover:text-white transition-colors flex items-center justify-center"
          >
            <Eye className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col gap-1.5">
        <Link href={`/products/${product.id}`}>
          <h3 className="text-sm font-semibold leading-tight hover:text-primary transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {/* Price */}
        <div className="flex items-center gap-2">
          <p className="text-base font-bold text-primary">${price}</p>
          {originalPrice && (
            <p className="text-sm text-muted-foreground line-through">${originalPrice}</p>
          )}
        </div>

        {/* Star rating */}
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star
              key={i}
              className={`h-3.5 w-3.5 ${i <= 4 ? "fill-yellow-400 text-yellow-400" : "text-gray-200 fill-gray-200"}`}
            />
          ))}
          <span className="text-xs text-muted-foreground ml-1">(88)</span>
        </div>
      </div>
    </div>
  )
}
