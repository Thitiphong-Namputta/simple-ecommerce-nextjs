"use client"

import Link from "next/link"
import { Search } from "lucide-react"
import { useSession } from "next-auth/react"
import { usePathname } from "next/navigation"
import UserMenu from "./UserMenu"
import CartIcon from "@/components/cart/CartIcon"
import WishlistIcon from "@/components/wishlist/WishlistIcon"

export default function Header() {
  const { data: session } = useSession()
  const pathname = usePathname()

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/contact", label: "Contact" },
    { href: "/about", label: "About" },
    ...(!session ? [{ href: "/signup", label: "Sign Up" }] : []),
  ]

  return (
    <div className="sticky top-0 z-50 w-full">
      {/* Announcement bar */}
      <div className="bg-black text-white text-center text-xs sm:text-sm py-2 px-4 flex items-center justify-center">
        <span>
          Summer Sale For All Swim Suits And Free Express Delivery —{" "}
          <Link
            href="/products"
            className="font-semibold underline underline-offset-2 hover:text-gray-300 transition-colors"
          >
            OFF 50%! ShopNow
          </Link>
        </span>
      </div>

      {/* Main header */}
      <header className="bg-white border-b shadow-sm">
        <div className="container mx-auto flex h-16 items-center gap-6 px-4">
          {/* Logo */}
          <Link href="/" className="font-bold text-2xl text-black shrink-0 italic">
            Exclusive
          </Link>

          {/* Nav links (desktop) */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`text-sm font-medium transition-colors ${
                  pathname === href
                    ? "text-gray-900 underline underline-offset-4"
                    : "text-gray-700 hover:text-primary"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Search bar */}
          <div className="hidden md:flex items-center relative w-52 lg:w-64">
            <input
              type="search"
              placeholder="What are you looking for?"
              className="w-full bg-gray-100 border-0 rounded px-4 py-2 pr-10 text-sm outline-none focus:ring-1 focus:ring-gray-300 placeholder-gray-400"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
          </div>

          {/* Icons */}
          <div className="flex items-center gap-1 shrink-0">
            <WishlistIcon />
            <CartIcon />
            <UserMenu />
          </div>
        </div>
      </header>
    </div>
  )
}
