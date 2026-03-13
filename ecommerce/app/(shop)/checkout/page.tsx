"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useCart } from "@/components/cart/CartProvider"
import { getSubtotal } from "@/store/cart-store"

function formatPrice(cents: number) {
  return `$${(cents / 100).toFixed(0)}`
}

export default function CheckoutPage() {
  const store = useCart()
  const items = store((s) => s.items)
  const subtotal = getSubtotal(items)

  const [paymentMethod, setPaymentMethod] = useState<"bank" | "cod">("cod")
  const [coupon, setCoupon] = useState("")

  return (
    <div className="max-w-7xl mx-auto">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-10 flex items-center gap-2 flex-wrap">
        <Link href="/account" className="hover:text-gray-800">Account</Link>
        <span>/</span>
        <Link href="/account" className="hover:text-gray-800">My Account</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-gray-800">Product</Link>
        <span>/</span>
        <Link href="/cart" className="hover:text-gray-800">View Cart</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium">CheckOut</span>
      </nav>

      <h1 className="text-3xl font-medium mb-10">Billing Details</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Billing form */}
        <form className="space-y-5">
          <div>
            <label htmlFor="firstName" className="block text-sm text-gray-700 mb-1.5">
              First Name <span className="text-[#DB4444]">*</span>
            </label>
            <input
              id="firstName"
              type="text"
              className="w-full px-4 py-3 bg-gray-100 rounded text-sm outline-none focus:bg-white focus:ring-1 focus:ring-[#DB4444]"
            />
          </div>

          <div>
            <label htmlFor="companyName" className="block text-sm text-gray-700 mb-1.5">Company Name</label>
            <input
              id="companyName"
              type="text"
              className="w-full px-4 py-3 bg-gray-100 rounded text-sm outline-none focus:bg-white focus:ring-1 focus:ring-[#DB4444]"
            />
          </div>

          <div>
            <label htmlFor="streetAddress" className="block text-sm text-gray-700 mb-1.5">
              Street Address <span className="text-[#DB4444]">*</span>
            </label>
            <input
              id="streetAddress"
              type="text"
              className="w-full px-4 py-3 bg-gray-100 rounded text-sm outline-none focus:bg-white focus:ring-1 focus:ring-[#DB4444]"
            />
          </div>

          <div>
            <label htmlFor="apartment" className="block text-sm text-gray-700 mb-1.5">
              Apartment, floor, etc. (optional)
            </label>
            <input
              id="apartment"
              type="text"
              className="w-full px-4 py-3 bg-gray-100 rounded text-sm outline-none focus:bg-white focus:ring-1 focus:ring-[#DB4444]"
            />
          </div>

          <div>
            <label htmlFor="city" className="block text-sm text-gray-700 mb-1.5">
              Town/City <span className="text-[#DB4444]">*</span>
            </label>
            <input
              id="city"
              type="text"
              className="w-full px-4 py-3 bg-gray-100 rounded text-sm outline-none focus:bg-white focus:ring-1 focus:ring-[#DB4444]"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm text-gray-700 mb-1.5">
              Phone Number <span className="text-[#DB4444]">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              className="w-full px-4 py-3 bg-gray-100 rounded text-sm outline-none focus:bg-white focus:ring-1 focus:ring-[#DB4444]"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm text-gray-700 mb-1.5">
              Email Address <span className="text-[#DB4444]">*</span>
            </label>
            <input
              id="email"
              type="email"
              className="w-full px-4 py-3 bg-gray-100 rounded text-sm outline-none focus:bg-white focus:ring-1 focus:ring-[#DB4444]"
            />
          </div>

          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" className="w-4 h-4 accent-[#DB4444]" />
            <span className="text-sm text-gray-600">Save this information for faster check-out next time</span>
          </label>
        </form>

        {/* Right: Order summary */}
        <div className="space-y-6">
          {/* Items */}
          <div className="space-y-4">
            {items.length === 0 ? (
              <p className="text-sm text-gray-500">No items in cart.</p>
            ) : (
              items.map(({ product, quantity }) => (
                <div key={product.id} className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gray-100 rounded flex items-center justify-center shrink-0">
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={56}
                        height={56}
                        className="object-contain"
                      />
                    </div>
                    <span className="text-sm">{product.name}{quantity > 1 ? ` ×${quantity}` : ""}</span>
                  </div>
                  <span className="text-sm font-medium shrink-0">{formatPrice(product.price * quantity)}</span>
                </div>
              ))
            )}
          </div>

          <div className="border-t border-gray-200 pt-4 space-y-3">
            <div className="flex justify-between text-sm">
              <span>Subtotal:</span>
              <span className="font-medium">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm border-t border-gray-200 pt-3">
              <span>Shipping:</span>
              <span className="font-medium">Free</span>
            </div>
            <div className="flex justify-between text-sm font-semibold border-t border-gray-200 pt-3">
              <span>Total:</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
          </div>

          {/* Payment method */}
          <div className="space-y-3">
            <label className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="payment"
                  value="bank"
                  checked={paymentMethod === "bank"}
                  onChange={() => setPaymentMethod("bank")}
                  className="w-4 h-4 accent-[#DB4444]"
                />
                <span className="text-sm">Bank</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-gray-400">
                <span className="border px-1.5 py-0.5 rounded">bKash</span>
                <span className="border px-1.5 py-0.5 rounded text-blue-600">VISA</span>
                <span className="border px-1.5 py-0.5 rounded text-red-600">MC</span>
              </div>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === "cod"}
                onChange={() => setPaymentMethod("cod")}
                className="w-4 h-4 accent-[#DB4444]"
              />
              <span className="text-sm">Cash on delivery</span>
            </label>
          </div>

          {/* Coupon */}
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Coupon Code"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              className="flex-1 px-4 py-3 border border-gray-300 rounded text-sm outline-none focus:ring-1 focus:ring-[#DB4444]"
            />
            <button
              type="button"
              className="bg-[#DB4444] hover:bg-red-600 text-white px-6 py-3 rounded text-sm font-medium transition-colors shrink-0"
            >
              Apply Coupon
            </button>
          </div>

          {/* Place Order */}
          <button
            type="button"
            className="bg-[#DB4444] hover:bg-red-600 text-white px-10 py-4 rounded text-sm font-medium transition-colors"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  )
}
