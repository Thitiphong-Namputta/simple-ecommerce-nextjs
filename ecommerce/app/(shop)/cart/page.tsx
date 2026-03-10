"use client"

import Image from "next/image"
import Link from "next/link"
import { ShoppingCart, Trash2 } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { useCart } from "@/components/cart/CartProvider"
import { getSubtotal } from "@/store/cart-store"

function formatPrice(cents: number) {
  return `$${(cents / 100).toFixed(0)}`
}

export default function CartPage() {
  const store = useCart()
  const items = store((s) => s.items)
  const updateQuantity = store((s) => s.updateQuantity)
  const removeItem = store((s) => s.removeItem)
  const clearCart = store((s) => s.clearCart)

  const subtotalCents = getSubtotal(items)

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto">
        <nav className="text-sm text-gray-500 mb-10 flex items-center gap-2">
          <Link href="/" className="hover:text-gray-800">Home</Link>
          <span>/</span>
          <span className="text-gray-800 font-medium">Cart</span>
        </nav>
        <div className="flex flex-col items-center justify-center py-24 text-center gap-4">
          <ShoppingCart className="h-16 w-16 text-gray-300" />
          <p className="text-lg font-medium text-gray-700">Your cart is empty</p>
          <Link
            href="/products"
            className="border border-gray-300 hover:border-gray-800 px-8 py-3 rounded text-sm font-medium transition-colors"
          >
            Return To Shop
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-10 flex items-center gap-2">
        <Link href="/" className="hover:text-gray-800">Home</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium">Cart</span>
      </nav>

      {/* Cart table */}
      <div className="w-full mb-6">
        {/* Table header */}
        <div className="grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 px-6 py-4 shadow-sm rounded-sm text-sm font-medium text-gray-700 mb-4">
          <span>Product</span>
          <span className="text-center">Price</span>
          <span className="text-center">Quantity</span>
          <span className="text-right">Subtotal</span>
          <span></span>
        </div>

        {/* Table rows */}
        <AnimatePresence initial={false}>
          <div className="space-y-2">
          {items.map((item) => {
            const lineTotal = item.product.price * item.quantity
            return (
              <motion.div
                key={item.product.id}
                layout
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60, transition: { duration: 0.25 } }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 px-6 py-5 shadow-sm rounded-sm items-center"
              >
                {/* Product */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gray-100 rounded flex items-center justify-center shrink-0">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      width={56}
                      height={56}
                      className="object-contain"
                      unoptimized
                    />
                  </div>
                  <span className="text-sm">{item.product.name}</span>
                </div>

                {/* Price */}
                <p className="text-sm text-center text-gray-500">
                  {formatPrice(item.product.price)}
                </p>

                {/* Quantity — native number input */}
                <div className="flex justify-center">
                  <input
                    type="number"
                    min={1}
                    title={`Quantity for ${item.product.name}`}
                    value={item.quantity}
                    onChange={(e) => {
                      const val = parseInt(e.target.value)
                      if (!isNaN(val) && val >= 1) {
                        updateQuantity(item.product.id, val)
                      }
                    }}
                    className="w-20 border border-gray-300 rounded px-3 py-2 text-sm text-center outline-none focus:ring-1 focus:ring-gray-400"
                  />
                </div>

                {/* Subtotal */}
                <p className="text-sm font-medium text-right">
                  {formatPrice(lineTotal)}
                </p>

                {/* Delete */}
                <button
                  type="button"
                  aria-label={`Remove ${item.product.name}`}
                  onClick={() => removeItem(item.product.id)}
                  className="text-gray-400 hover:text-[#DB4444] transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </motion.div>
            )
          })}
          </div>
        </AnimatePresence>
      </div>

      {/* Action buttons */}
      <div className="flex items-center justify-between mb-12">
        <Link
          href="/products"
          className="border border-gray-300 hover:border-gray-800 px-8 py-3 rounded text-sm font-medium transition-colors"
        >
          Return To Shop
        </Link>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={clearCart}
            className="border border-gray-300 hover:border-[#DB4444] hover:text-[#DB4444] px-6 py-3 rounded text-sm font-medium transition-colors flex items-center gap-2"
          >
            <Trash2 className="h-4 w-4" />
            Clear Cart
          </button>
          <button
            type="button"
            className="border border-gray-300 hover:border-gray-800 px-8 py-3 rounded text-sm font-medium transition-colors"
          >
            Update Cart
          </button>
        </div>
      </div>

      {/* Coupon + Cart Total */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Coupon */}
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Coupon Code"
            className="flex-1 border border-gray-300 rounded px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-gray-400 placeholder-gray-400"
          />
          <button
            type="button"
            className="bg-[#DB4444] hover:bg-red-600 text-white px-8 py-3 rounded text-sm font-medium transition-colors shrink-0"
          >
            Apply Coupon
          </button>
        </div>

        {/* Cart Total box */}
        <div className="border border-gray-300 rounded-sm p-6 space-y-4">
          <h2 className="text-base font-semibold">Cart Total</h2>

          <div className="flex justify-between text-sm py-3 border-t border-gray-200">
            <span>Subtotal:</span>
            <span className="font-medium">{formatPrice(subtotalCents)}</span>
          </div>

          <div className="flex justify-between text-sm py-3 border-t border-gray-200">
            <span>Shipping:</span>
            <span className="font-medium">Free</span>
          </div>

          <div className="flex justify-between text-sm font-semibold py-3 border-t border-gray-200">
            <span>Total:</span>
            <span>{formatPrice(subtotalCents)}</span>
          </div>

          <Link
            href="/checkout"
            className="block w-full bg-[#DB4444] hover:bg-red-600 text-white text-center py-4 rounded text-sm font-medium transition-colors mt-2"
          >
            Proceed to checkout
          </Link>
        </div>
      </div>
    </div>
  )
}
