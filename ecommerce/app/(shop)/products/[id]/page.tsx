import { notFound } from "next/navigation"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { getProductById } from "@/lib/data/products"
import ProductDetail from "@/components/products/ProductDetail"
import { Button } from "@/components/ui/button"

interface ProductPageProps {
  params: Promise<{ id: string }>
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params
  const product = getProductById(id)

  if (!product) notFound()

  return (
    <div>
      <Button variant="ghost" size="sm" asChild className="mb-6 -ml-2 gap-1">
        <Link href="/products">
          <ChevronLeft className="h-4 w-4" />
          กลับไปยังสินค้า
        </Link>
      </Button>
      <ProductDetail product={product} />
    </div>
  )
}
