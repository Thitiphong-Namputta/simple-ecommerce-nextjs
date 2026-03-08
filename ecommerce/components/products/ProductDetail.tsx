"use client"

import Image from "next/image"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Minus, Plus, Heart, Truck, RefreshCw, Star } from "lucide-react"
import { useCart } from "@/components/cart/CartProvider"
import { useWishlist } from "@/components/wishlist/WishlistProvider"
import ProductCard from "./ProductCard"
import type { Product } from "@/types"

const SIZES = ["XS", "S", "M", "L", "XL"]
const COLOURS = [
  { label: "Gray", className: "bg-gray-500" },
  { label: "Red", className: "bg-[#DB4444]" },
]

interface ProductDetailProps {
  product: Product
  relatedProducts: Product[]
}

export default function ProductDetail({ product, relatedProducts }: ProductDetailProps) {
  const router = useRouter()
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState("M")
  const [selectedColor, setSelectedColor] = useState(COLOURS[0].label)
  const [activeThumb, setActiveThumb] = useState(0)

  const cartStore = useCart()
  const addItem = cartStore((s) => s.addItem)

  const wishlistStore = useWishlist()
  const addToWishlist = wishlistStore((s) => s.addItem)
  const removeFromWishlist = wishlistStore((s) => s.removeItem)
  const isInWishlist = wishlistStore((s) => s.isInWishlist)
  const wishlisted = isInWishlist(product.id)

  const price = (product.price / 100).toFixed(2)

  const handleBuyNow = () => {
    addItem(product, quantity)
    router.push("/cart")
  }

  const handleToggleWishlist = () => {
    if (wishlisted) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist(product)
    }
  }

  return (
    <div>
      {/* Main product section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
        {/* Left: Thumbnail strip + Main image */}
        <div className="flex gap-4">
          {/* Thumbnail strip */}
          <div className="flex flex-col gap-3 shrink-0">
            {[0, 1, 2, 3].map((i) => (
              <button
                type="button"
                key={i}
                aria-label={`View thumbnail ${i + 1}`}
                onClick={() => setActiveThumb(i)}
                className={`w-16 h-16 rounded border-2 overflow-hidden bg-gray-50 flex items-center justify-center transition-colors ${
                  activeThumb === i ? "border-[#DB4444]" : "border-gray-200 hover:border-gray-400"
                }`}
              >
                <Image
                  src={product.image}
                  alt={`${product.name} thumbnail ${i + 1}`}
                  width={64}
                  height={64}
                  className="object-contain p-1"
                  unoptimized
                />
              </button>
            ))}
          </div>

          {/* Main image */}
          <div className="flex-1 bg-gray-50 rounded-lg overflow-hidden flex items-center justify-center min-h-80 relative">
            {product.stock === 0 && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-10">
                <span className="bg-white text-black text-sm font-semibold px-4 py-2 rounded">
                  Out of Stock
                </span>
              </div>
            )}
            <Image
              src={product.image}
              alt={product.name}
              width={400}
              height={400}
              className="object-contain p-6 max-h-96 w-full"
              unoptimized
            />
          </div>
        </div>

        {/* Right: Product info */}
        <div className="flex flex-col gap-4">
          <h1 className="text-2xl font-semibold">{product.name}</h1>

          {/* Rating + Stock */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i <= 4 ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-500">(88 Reviews)</span>
            <span className="text-gray-300">|</span>
            {product.stock > 0 ? (
              <span className="text-sm text-green-500 font-medium">In Stock</span>
            ) : (
              <span className="text-sm text-red-500 font-medium">Out of Stock</span>
            )}
          </div>

          {/* Price */}
          <p className="text-2xl font-medium">${price}</p>

          {/* Description */}
          <p className="text-sm text-gray-600 leading-relaxed border-b border-gray-200 pb-4">
            {product.description}
          </p>

          {/* Colours */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">Colours:</span>
            <div className="flex items-center gap-2">
              {COLOURS.map((color) => (
                <button
                  type="button"
                  key={color.label}
                  aria-label={`Select ${color.label} colour`}
                  onClick={() => setSelectedColor(color.label)}
                  className={`w-5 h-5 rounded-full transition-all ${color.className} ${
                    selectedColor === color.label
                      ? "ring-2 ring-offset-2 ring-gray-800"
                      : "hover:ring-2 hover:ring-offset-2 hover:ring-gray-400"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">Size:</span>
            <div className="flex items-center gap-2">
              {SIZES.map((size) => (
                <button
                  type="button"
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-9 h-9 rounded text-sm font-medium border transition-colors ${
                    selectedSize === size
                      ? "bg-[#DB4444] text-white border-[#DB4444]"
                      : "border-gray-300 hover:border-gray-800"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + Buy Now + Wishlist */}
          {product.stock > 0 && (
            <div className="flex items-center gap-4">
              {/* Quantity control */}
              <div className="flex items-center border border-gray-300 rounded overflow-hidden">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-11 flex items-center justify-center hover:bg-gray-100 transition-colors"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 h-11 flex items-center justify-center text-sm font-medium border-x border-gray-300">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="w-10 h-11 flex items-center justify-center bg-[#DB4444] text-white hover:bg-red-600 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              {/* Buy Now */}
              <button
                type="button"
                onClick={handleBuyNow}
                className="flex-1 bg-[#DB4444] hover:bg-red-600 text-white h-11 rounded text-sm font-medium transition-colors"
              >
                Buy Now
              </button>

              {/* Wishlist heart */}
              <button
                type="button"
                aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                onClick={handleToggleWishlist}
                className="w-11 h-11 border border-gray-300 rounded flex items-center justify-center hover:border-gray-800 transition-colors"
              >
                <Heart
                  className={`h-5 w-5 transition-colors ${
                    wishlisted ? "fill-red-500 text-red-500" : "text-gray-600"
                  }`}
                />
              </button>
            </div>
          )}

          {/* Delivery info */}
          <div className="border border-gray-200 rounded-lg overflow-hidden mt-2">
            <div className="flex items-center gap-4 p-4">
              <Truck className="h-8 w-8 shrink-0 text-gray-700" />
              <div>
                <p className="text-sm font-medium">Free Delivery</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  Enter your postal code for Delivery Availability
                </p>
              </div>
            </div>
            <div className="border-t border-gray-200 flex items-center gap-4 p-4">
              <RefreshCw className="h-8 w-8 shrink-0 text-gray-700" />
              <div>
                <p className="text-sm font-medium">Return Delivery</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  Free 30 Days Delivery Returns.{" "}
                  <span className="underline cursor-pointer">Details</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Items */}
      {relatedProducts.length > 0 && (
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-5 h-10 bg-[#DB4444] rounded-sm" />
            <h2 className="text-base font-semibold">Related Item</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
