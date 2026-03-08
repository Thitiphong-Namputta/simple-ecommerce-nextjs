"use client"

import { ShoppingCart, Trash2 } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useWishlist } from "@/components/wishlist/WishlistProvider"
import { useCart } from "@/components/cart/CartProvider"
import { PRODUCTS } from "@/lib/data/products"
import type { Product } from "@/types"

function formatPrice(cents: number) {
  return `$${(cents / 100).toFixed(0)}`
}

function WishlistCard({ product }: { product: Product }) {
  const store = useWishlist()
  const removeItem = store((s) => s.removeItem)
  const cartStore = useCart()
  const addToCart = cartStore((s) => s.addItem)

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden group">
      {/* Image area */}
      <div className="relative bg-gray-50 h-52 flex items-center justify-center">
        {product.discountPercent && (
          <span className="absolute top-3 left-3 bg-[#DB4444] text-white text-xs px-2 py-0.5 rounded">
            -{product.discountPercent}%
          </span>
        )}
        <button
          onClick={() => removeItem(product.id)}
          className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow hover:bg-red-50 transition-colors"
        >
          <Trash2 className="w-4 h-4 text-gray-600" />
        </button>
        <Image
          src={product.image}
          alt={product.name}
          width={180}
          height={180}
          className="object-contain p-4"
        />
        {/* Add To Cart bar */}
        <button
          onClick={() => addToCart(product)}
          className="absolute bottom-0 left-0 right-0 bg-black text-white text-sm py-2.5 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ShoppingCart className="w-4 h-4" />
          Add To Cart
        </button>
      </div>
      {/* Info */}
      <div className="p-3">
        <p className="text-sm font-medium truncate">{product.name}</p>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-[#DB4444] font-medium text-sm">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-gray-400 text-sm line-through">{formatPrice(product.originalPrice)}</span>
          )}
        </div>
      </div>
    </div>
  )
}

export default function WishlistPage() {
  const store = useWishlist()
  const items = store((s) => s.items)
  const cartStore = useCart()
  const addToCart = cartStore((s) => s.addItem)

  const justForYou = PRODUCTS.slice(0, 4)

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-base font-medium">Wishlist ({items.length})</h1>
        <button
          onClick={() => items.forEach((p) => addToCart(p))}
          className="border border-gray-300 hover:border-gray-800 px-6 py-2 rounded text-sm font-medium transition-colors"
        >
          Move All To Bag
        </button>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <p className="mb-4">Your wishlist is empty.</p>
          <Link href="/products" className="text-[#DB4444] underline text-sm">Browse products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 mb-16">
          {items.map((product) => (
            <WishlistCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Just For You */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-5 h-10 bg-[#DB4444] rounded-sm" />
          <h2 className="text-base font-semibold">Just For You</h2>
        </div>
        <Link
          href="/products"
          className="border border-gray-300 hover:border-gray-800 px-6 py-2 rounded text-sm font-medium transition-colors"
        >
          See All
        </Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {justForYou.map((product) => (
          <div key={product.id} className="border border-gray-200 rounded-lg overflow-hidden group">
            <div className="relative bg-gray-50 h-52 flex items-center justify-center">
              {product.discountPercent && (
                <span className="absolute top-3 left-3 bg-[#DB4444] text-white text-xs px-2 py-0.5 rounded">
                  -{product.discountPercent}%
                </span>
              )}
              {product.isNew && (
                <span className="absolute top-3 left-3 bg-green-500 text-white text-xs px-2 py-0.5 rounded">
                  NEW
                </span>
              )}
              <Link href={`/products/${product.id}`}>
                <Image
                  src={product.image}
                  alt={product.name}
                  width={180}
                  height={180}
                  className="object-contain p-4"
                />
              </Link>
              <button
                onClick={() => addToCart(product)}
                className="absolute bottom-0 left-0 right-0 bg-black text-white text-sm py-2.5 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ShoppingCart className="w-4 h-4" />
                Add To Cart
              </button>
            </div>
            <div className="p-3">
              <Link href={`/products/${product.id}`} className="text-sm font-medium hover:text-[#DB4444] transition-colors line-clamp-1">
                {product.name}
              </Link>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[#DB4444] font-medium text-sm">{formatPrice(product.price)}</span>
                {product.originalPrice && (
                  <span className="text-gray-400 text-sm line-through">{formatPrice(product.originalPrice)}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
