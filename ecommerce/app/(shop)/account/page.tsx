"use client"

import { useSession } from "next-auth/react"
import { redirect } from "next/navigation"
import Link from "next/link"
const MENU = [
  {
    group: "Manage My Account",
    items: [
      { label: "My Profile", href: "/account", active: true },
      { label: "Address Book", href: "/account/address" },
      { label: "My Payment Options", href: "/account/payment" },
    ],
  },
  {
    group: "My Orders",
    items: [
      { label: "My Orders", href: "/account/orders" },
      { label: "My Returns", href: "/account/returns" },
      { label: "My Cancellations", href: "/account/cancellations" },
    ],
  },
  {
    group: "",
    items: [{ label: "My Wishlist", href: "/wishlist" }],
  },
]

export default function AccountPage() {
  const { data: session, status } = useSession()

  if (status === "loading") return null
  if (!session) redirect("/login")

  const nameParts = session.user?.name?.split(" ") ?? []
  const defaultFirstName = nameParts[0] ?? ""
  const defaultLastName = nameParts.slice(1).join(" ") ?? ""

  return (
    <div className="max-w-7xl mx-auto">
      {/* Breadcrumb + Welcome */}
      <div className="flex items-center justify-between mb-8">
        <nav className="text-sm text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-gray-800">Home</Link>
          <span>/</span>
          <span className="text-gray-800 font-medium">My Account</span>
        </nav>
        <p className="text-sm text-gray-600">
          Welcome!{" "}
          <span className="text-[#DB4444] font-medium">{session.user?.name}</span>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        {/* Sidebar menu */}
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

        {/* Profile form */}
        <div className="lg:col-span-3 border border-gray-100 rounded-lg p-8 shadow-sm">
          <h2 className="text-base font-semibold text-[#DB4444] mb-6">Edit Your Profile</h2>

          <form className="space-y-6">
            {/* Name row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="block text-sm text-gray-600 mb-1">First Name</label>
                <input
                  id="firstName"
                  type="text"
                  defaultValue={defaultFirstName}
                  className="w-full px-4 py-3 bg-gray-100 rounded text-sm outline-none focus:bg-white focus:ring-1 focus:ring-[#DB4444]"
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm text-gray-600 mb-1">Last Name</label>
                <input
                  id="lastName"
                  type="text"
                  defaultValue={defaultLastName}
                  className="w-full px-4 py-3 bg-gray-100 rounded text-sm outline-none focus:bg-white focus:ring-1 focus:ring-[#DB4444]"
                />
              </div>
            </div>

            {/* Email + Address row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="profileEmail" className="block text-sm text-gray-600 mb-1">Email</label>
                <input
                  id="profileEmail"
                  type="email"
                  defaultValue={session.user?.email ?? ""}
                  className="w-full px-4 py-3 bg-gray-100 rounded text-sm outline-none focus:bg-white focus:ring-1 focus:ring-[#DB4444]"
                />
              </div>
              <div>
                <label htmlFor="address" className="block text-sm text-gray-600 mb-1">Address</label>
                <input
                  id="address"
                  type="text"
                  placeholder="Kingston, 5236, United State"
                  className="w-full px-4 py-3 bg-gray-100 rounded text-sm outline-none focus:bg-white focus:ring-1 focus:ring-[#DB4444]"
                />
              </div>
            </div>

            {/* Password Changes */}
            <div>
              <p className="text-sm text-gray-600 mb-3">Password Changes</p>
              <div className="space-y-3">
                <label htmlFor="currentPassword" className="sr-only">Current Password</label>
                <input
                  id="currentPassword"
                  type="password"
                  placeholder="Current Password"
                  className="w-full px-4 py-3 bg-gray-100 rounded text-sm outline-none focus:bg-white focus:ring-1 focus:ring-[#DB4444]"
                />
                <label htmlFor="newPassword" className="sr-only">New Password</label>
                <input
                  id="newPassword"
                  type="password"
                  placeholder="New Password"
                  className="w-full px-4 py-3 bg-gray-100 rounded text-sm outline-none focus:bg-white focus:ring-1 focus:ring-[#DB4444]"
                />
                <label htmlFor="confirmPassword" className="sr-only">Confirm New Password</label>
                <input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm New Password"
                  className="w-full px-4 py-3 bg-gray-100 rounded text-sm outline-none focus:bg-white focus:ring-1 focus:ring-[#DB4444]"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-4 pt-2">
              <button
                type="button"
                className="px-8 py-3 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-[#DB4444] hover:bg-red-600 text-white px-8 py-3 rounded text-sm font-medium transition-colors"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
