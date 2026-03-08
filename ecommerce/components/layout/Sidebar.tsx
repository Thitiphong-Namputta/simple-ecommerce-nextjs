import Link from "next/link"
import { CATEGORIES } from "@/lib/data/products"
import { Separator } from "@/components/ui/separator"

export default function Sidebar() {
  return (
    <aside className="hidden md:flex w-[220px] shrink-0 flex-col border-r bg-background">
      <div className="p-4">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          หมวดหมู่สินค้า
        </p>
        <nav className="flex flex-col gap-1">
          <Link
            href="/products"
            className="px-3 py-2 rounded-md text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            สินค้าทั้งหมด
          </Link>
          <Separator className="my-1" />
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={`/products?category=${cat}`}
              className="px-3 py-2 rounded-md text-sm hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              {cat}
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  )
}
