import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { ShoppingBag } from "lucide-react"

const MENU = [
  {
    group: "Manage My Account",
    items: [
      { label: "My Profile", href: "/account" },
      { label: "Address Book", href: "/account/address" },
      { label: "My Payment Options", href: "/account/payment" },
    ],
  },
  {
    group: "My Orders",
    items: [
      { label: "My Orders", href: "/account/orders", active: true },
      { label: "My Returns", href: "/account/returns" },
      { label: "My Cancellations", href: "/account/cancellations" },
    ],
  },
  {
    group: "",
    items: [{ label: "My Wishlist", href: "/wishlist" }],
  },
]

const STATUS_STYLES: Record<string, string> = {
  PENDING:    "bg-gray-100 text-gray-600",
  CONFIRMED:  "bg-blue-100 text-blue-700",
  PROCESSING: "bg-yellow-100 text-yellow-700",
  SHIPPED:    "bg-purple-100 text-purple-700",
  DELIVERED:  "bg-green-100 text-green-700",
  CANCELLED:  "bg-red-100 text-red-600",
}

function formatPrice(cents: number) {
  return `$${(cents / 100).toFixed(2)}`
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit", month: "short", year: "numeric",
  })
}

interface OrderItem {
  id: string
  quantity: number
}

interface Order {
  id: string
  status: string
  total: number
  createdAt: string
  items: OrderItem[]
}

export default async function MyOrdersPage() {
  const session = await auth()
  if (!session) redirect("/login")

  let orders: Order[] = []
  try {
    const res = await fetch(`${process.env.BACKEND_URL}/api/v1/orders`, {
      headers: { Authorization: `Bearer ${session.user.backendToken}` },
      cache: "no-store",
    })
    if (res.ok) {
      const body = await res.json()
      orders = body.data ?? []
    }
  } catch {
    // backend ไม่พร้อม — แสดง empty state
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Breadcrumb + Welcome */}
      <div className="flex items-center justify-between mb-8">
        <nav className="text-sm text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-gray-800">Home</Link>
          <span>/</span>
          <Link href="/account" className="hover:text-gray-800">My Account</Link>
          <span>/</span>
          <span className="text-gray-800 font-medium">My Orders</span>
        </nav>
        <p className="text-sm text-gray-600">
          Welcome!{" "}
          <span className="text-[#DB4444] font-medium">{session.user?.name}</span>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        {/* Sidebar */}
        <aside className="lg:col-span-1">
          {MENU.map((section) => (
            <div key={section.group} className="mb-6">
              {section.group && (
                <p className="text-sm font-semibold text-gray-800 mb-2">{section.group}</p>
              )}
              <ul className="space-y-2">
                {section.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className={`text-sm pl-2 hover:text-[#DB4444] transition-colors ${
                        item.active ? "text-[#DB4444] font-medium" : "text-gray-500"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>

        {/* Orders content */}
        <div className="lg:col-span-3 border border-gray-100 rounded-lg p-8 shadow-sm">
          <h2 className="text-base font-semibold text-[#DB4444] mb-6">My Orders</h2>

          {orders.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <ShoppingBag className="w-16 h-16 text-gray-200 mb-4" />
              <p className="text-gray-500 mb-2">You haven&apos;t placed any orders yet.</p>
              <Link
                href="/products"
                className="mt-4 bg-[#DB4444] hover:bg-red-600 text-white px-6 py-2.5 rounded text-sm font-medium transition-colors"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-500 text-left">
                    <th className="pb-3 font-medium">Order ID</th>
                    <th className="pb-3 font-medium">Date</th>
                    <th className="pb-3 font-medium">Items</th>
                    <th className="pb-3 font-medium">Total</th>
                    <th className="pb-3 font-medium">Status</th>
                    <th className="pb-3 font-medium"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {orders.map((order) => (
                    <tr key={order.id} className="py-4">
                      <td className="py-4 font-mono text-xs text-gray-600">
                        #{order.id.slice(0, 8).toUpperCase()}
                      </td>
                      <td className="py-4 text-gray-600">{formatDate(order.createdAt)}</td>
                      <td className="py-4 text-gray-600">
                        {order.items.reduce((sum, i) => sum + i.quantity, 0)} item(s)
                      </td>
                      <td className="py-4 font-medium">{formatPrice(order.total)}</td>
                      <td className="py-4">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${
                            STATUS_STYLES[order.status] ?? "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="py-4">
                        <Link
                          href={`/account/orders/${order.id}`}
                          className="text-[#DB4444] hover:underline text-xs font-medium"
                        >
                          View Details
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
