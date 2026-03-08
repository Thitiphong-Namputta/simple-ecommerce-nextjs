"use client"

import Link from "next/link"
import { useSession } from "next-auth/react"
import { usePathname } from "next/navigation"

export default function Navbar() {
  const { data: session } = useSession()
  const pathname = usePathname()

  const links = [
    { href: "/", label: "Home" },
    { href: "/contact", label: "Contact" },
    { href: "/about", label: "About" },
    ...(!session ? [{ href: "/signup", label: "Sign Up" }] : []),
  ]

  return (
    <nav className="hidden md:block w-full border-b bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-6 h-11">
          {links.map(({ href, label }) => {
            const isActive = pathname === href
            return (
              <Link
                key={href}
                href={href}
                className={`text-sm font-medium transition-colors relative ${
                  isActive
                    ? "text-gray-900 underline underline-offset-4"
                    : "text-gray-700 hover:text-primary"
                }`}
              >
                {label}
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
