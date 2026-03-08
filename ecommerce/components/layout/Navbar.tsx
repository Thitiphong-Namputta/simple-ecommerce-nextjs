import Link from "next/link"
import { CATEGORIES } from "@/lib/data/products"

export default function Navbar() {
  return (
    <nav className="hidden md:block w-full border-b bg-background">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-1 h-11 overflow-x-auto">
          <Link
            href="/"
            className="px-3 py-1.5 rounded-md text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors whitespace-nowrap"
          >
            หน้าแรก
          </Link>
          <Link
            href="/products"
            className="px-3 py-1.5 rounded-md text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors whitespace-nowrap"
          >
            สินค้าทั้งหมด
          </Link>
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={`/products?category=${cat}`}
              className="px-3 py-1.5 rounded-md text-sm hover:bg-accent hover:text-accent-foreground transition-colors whitespace-nowrap"
            >
              {cat}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
