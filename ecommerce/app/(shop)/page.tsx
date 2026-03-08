import Link from "next/link"
import { PRODUCTS, FLASH_SALE_PRODUCTS, NEW_ARRIVAL_PRODUCTS } from "@/lib/data/products"
import ProductGrid from "@/components/products/ProductGrid"
import { Button } from "@/components/ui/button"
import HeroBanner from "@/components/home/HeroBanner"
import FlashSales from "@/components/home/FlashSales"
import BrowseByCategory from "@/components/home/BrowseByCategory"
import MusicPromoBanner from "@/components/home/MusicPromoBanner"
import NewArrivalGrid from "@/components/home/NewArrivalGrid"
import ServicesRow from "@/components/home/ServicesRow"
import SectionHeader from "@/components/home/SectionHeader"

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Banner */}
      <HeroBanner />

      <div className="space-y-16 py-12">
        {/* Flash Sales */}
        <FlashSales products={FLASH_SALE_PRODUCTS} />

        <hr className="border-gray-100" />

        {/* Browse By Category */}
        <BrowseByCategory />

        <hr className="border-gray-100" />

        {/* Best Selling Products */}
        <section>
          <SectionHeader label="This Month" title="Best Selling Products">
            <Button asChild className="bg-primary hover:bg-primary/90 text-white">
              <Link href="/products">View All</Link>
            </Button>
          </SectionHeader>
          <ProductGrid products={PRODUCTS.slice(0, 4)} />
        </section>

        {/* Music Promo Banner */}
        <MusicPromoBanner />

        {/* Explore Our Products */}
        <section>
          <SectionHeader label="Our Products" title="Explore Our Products" />
          <ProductGrid products={PRODUCTS} />
          <div className="flex justify-center mt-8">
            <Button asChild className="px-12">
              <Link href="/products">View All Products</Link>
            </Button>
          </div>
        </section>

        {/* New Arrival */}
        <section>
          <SectionHeader label="Featured" title="New Arrival" />
          <NewArrivalGrid products={NEW_ARRIVAL_PRODUCTS} />
        </section>

        {/* Services */}
        <ServicesRow />
      </div>
    </div>
  )
}
