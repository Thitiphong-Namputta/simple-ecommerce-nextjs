import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import MobileMenu from "./MobileMenu"
import UserMenu from "./UserMenu"
import CartIcon from "@/components/cart/CartIcon"

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Left: Mobile menu + Logo */}
        <div className="flex items-center gap-2">
          <MobileMenu />
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <ShoppingBag className="h-6 w-6 text-primary" />
            <span>ShopNext</span>
          </Link>
        </div>

        {/* Right: Cart + User */}
        <div className="flex items-center gap-1">
          <CartIcon />
          <UserMenu />
        </div>
      </div>
    </header>
  )
}
