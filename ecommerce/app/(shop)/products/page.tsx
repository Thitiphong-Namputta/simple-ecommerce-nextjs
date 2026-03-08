import { PRODUCTS, CATEGORIES, getProductsByCategory } from "@/lib/data/products"
import ProductGrid from "@/components/products/ProductGrid"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

interface ProductsPageProps {
  searchParams: Promise<{ category?: string }>
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams
  const selectedCategory = params.category
  const products = selectedCategory
    ? getProductsByCategory(selectedCategory)
    : PRODUCTS

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          {selectedCategory ? selectedCategory : "สินค้าทั้งหมด"}
        </h1>
        <p className="text-muted-foreground mt-1">{products.length} รายการ</p>
      </div>

      {/* Category filter pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        <Link href="/products">
          <Badge
            variant={!selectedCategory ? "default" : "outline"}
            className="cursor-pointer"
          >
            ทั้งหมด
          </Badge>
        </Link>
        {CATEGORIES.map((cat) => (
          <Link key={cat} href={`/products?category=${cat}`}>
            <Badge
              variant={selectedCategory === cat ? "default" : "outline"}
              className="cursor-pointer"
            >
              {cat}
            </Badge>
          </Link>
        ))}
      </div>

      <ProductGrid products={products} />
    </div>
  )
}
