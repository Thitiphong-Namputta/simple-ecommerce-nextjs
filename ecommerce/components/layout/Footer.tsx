import Link from "next/link"
import { ShoppingBag } from "lucide-react"

export default function Footer() {
  return (
    <footer className="border-t bg-background mt-auto">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-semibold">
            <ShoppingBag className="h-5 w-5 text-primary" />
            <span>ShopNext</span>
          </div>

          <nav className="flex items-center gap-4 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              หน้าแรก
            </Link>
            <Link href="/products" className="hover:text-foreground transition-colors">
              สินค้า
            </Link>
            <Link href="/cart" className="hover:text-foreground transition-colors">
              ตะกร้า
            </Link>
          </nav>

          <p className="text-sm text-muted-foreground">
            © 2026 ShopNext. สงวนลิขสิทธิ์
          </p>
        </div>
      </div>
    </footer>
  )
}
