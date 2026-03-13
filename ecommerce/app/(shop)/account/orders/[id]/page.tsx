import { auth } from "@/lib/auth"
import { redirect, notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"

const ORDER_STATUS_STYLES: Record<string, string> = {
  PENDING:    "bg-gray-100 text-gray-600",
  CONFIRMED:  "bg-blue-100 text-blue-700",
  PROCESSING: "bg-yellow-100 text-yellow-700",
  SHIPPED:    "bg-purple-100 text-purple-700",
  DELIVERED:  "bg-green-100 text-green-700",
  CANCELLED:  "bg-red-100 text-red-600",
}

const TXN_STATUS_STYLES: Record<string, string> = {
  PENDING:  "bg-gray-100 text-gray-600",
  SUCCESS:  "bg-green-100 text-green-700",
  FAILED:   "bg-red-100 text-red-600",
  REFUNDED: "bg-yellow-100 text-yellow-700",
}

function formatPrice(cents: number) {
  return `$${(cents / 100).toFixed(2)}`
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  })
}

interface OrderItem {
  id: string
  productName: string
  productImage: string
  price: number
  quantity: number
  subtotal: number
}

interface Order {
  id: string
  status: string
  subtotal: number
  shipping: number
  tax: number
  total: number
  createdAt: string
  firstName: string
  companyName?: string
  streetAddress: string
  apartment?: string
  city: string
  phone: string
  email: string
  couponCode?: string
  items: OrderItem[]
  transaction?: {
    id: string
    amount: number
    status: string
    reference?: string
    paymentMethod: { name: string; code: string }
  }
}

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const session = await auth()
  if (!session) redirect("/login")

  const { id } = await params

  let order: Order | null = null
  try {
    const res = await fetch(`${process.env.BACKEND_URL}/api/v1/orders/${id}`, {
      headers: { Authorization: `Bearer ${session.user.backendToken}` },
      cache: "no-store",
    })
    if (res.status === 404 || res.status === 403) notFound()
    if (res.ok) {
      const body = await res.json()
      order = body.data
    }
  } catch {
    notFound()
  }

  if (!order) notFound()

  return (
    <div className="max-w-4xl mx-auto">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 flex items-center gap-2 mb-8 flex-wrap">
        <Link href="/" className="hover:text-gray-800">Home</Link>
        <span>/</span>
        <Link href="/account" className="hover:text-gray-800">My Account</Link>
        <span>/</span>
        <Link href="/account/orders" className="hover:text-gray-800">My Orders</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium">#{order.id.slice(0, 8).toUpperCase()}</span>
      </nav>

      {/* Order header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">
            Order #{order.id.slice(0, 8).toUpperCase()}
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">Placed on {formatDate(order.createdAt)}</p>
        </div>
        <span
          className={`inline-block px-3 py-1.5 rounded-full text-sm font-medium ${
            ORDER_STATUS_STYLES[order.status] ?? "bg-gray-100 text-gray-600"
          }`}
        >
          {order.status}
        </span>
      </div>

      <div className="space-y-6">
        {/* Transaction card */}
        {order.transaction && (
          <div className="border border-gray-100 rounded-lg p-6 shadow-sm">
            <h2 className="text-sm font-semibold text-gray-800 mb-4">Payment</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-gray-400 mb-1">Method</p>
                <p className="font-medium">{order.transaction.paymentMethod.name}</p>
              </div>
              <div>
                <p className="text-gray-400 mb-1">Status</p>
                <span
                  className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                    TXN_STATUS_STYLES[order.transaction.status] ?? "bg-gray-100 text-gray-600"
                  }`}
                >
                  {order.transaction.status}
                </span>
              </div>
              <div>
                <p className="text-gray-400 mb-1">Amount</p>
                <p className="font-medium">{formatPrice(order.transaction.amount)}</p>
              </div>
              {order.transaction.reference && (
                <div>
                  <p className="text-gray-400 mb-1">Reference</p>
                  <p className="font-mono text-xs">{order.transaction.reference}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Shipping address card */}
        <div className="border border-gray-100 rounded-lg p-6 shadow-sm">
          <h2 className="text-sm font-semibold text-gray-800 mb-4">Shipping Address</h2>
          <div className="text-sm text-gray-600 space-y-1">
            <p className="font-medium text-gray-800">
              {order.firstName}
              {order.companyName ? ` — ${order.companyName}` : ""}
            </p>
            <p>{order.streetAddress}{order.apartment ? `, ${order.apartment}` : ""}</p>
            <p>{order.city}</p>
            <p>{order.phone}</p>
            <p>{order.email}</p>
            {order.couponCode && (
              <p className="text-[#DB4444]">Coupon: {order.couponCode}</p>
            )}
          </div>
        </div>

        {/* Order items */}
        <div className="border border-gray-100 rounded-lg p-6 shadow-sm">
          <h2 className="text-sm font-semibold text-gray-800 mb-4">Items</h2>
          <div className="space-y-4">
            {order.items.map((item) => (
              <div key={item.id} className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gray-50 rounded flex items-center justify-center shrink-0">
                  <Image
                    src={item.productImage}
                    alt={item.productName}
                    width={56}
                    height={56}
                    className="object-contain"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{item.productName}</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {formatPrice(item.price)} × {item.quantity}
                  </p>
                </div>
                <p className="text-sm font-medium shrink-0">{formatPrice(item.subtotal)}</p>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="mt-6 pt-4 border-t border-gray-100 space-y-2 text-sm">
            <div className="flex justify-between text-gray-500">
              <span>Subtotal</span>
              <span>{formatPrice(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Shipping</span>
              <span>{order.shipping === 0 ? "Free" : formatPrice(order.shipping)}</span>
            </div>
            {order.tax > 0 && (
              <div className="flex justify-between text-gray-500">
                <span>Tax</span>
                <span>{formatPrice(order.tax)}</span>
              </div>
            )}
            <div className="flex justify-between font-semibold text-gray-800 pt-2 border-t border-gray-100">
              <span>Total</span>
              <span>{formatPrice(order.total)}</span>
            </div>
          </div>
        </div>

        <div className="flex justify-start">
          <Link
            href="/account/orders"
            className="text-sm text-gray-500 hover:text-[#DB4444] transition-colors"
          >
            ← Back to My Orders
          </Link>
        </div>
      </div>
    </div>
  )
}
