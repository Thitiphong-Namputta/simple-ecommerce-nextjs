import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { CartProvider } from "@/components/cart/CartProvider"
import { WishlistProvider } from "@/components/wishlist/WishlistProvider"

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <WishlistProvider>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1 min-w-0 p-4 md:p-6">{children}</main>
          <Footer />
        </div>
      </WishlistProvider>
    </CartProvider>
  )
}
