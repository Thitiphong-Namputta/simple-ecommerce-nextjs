import { notFound } from "next/navigation"
import Link from "next/link"
import { getProductById, PRODUCTS } from "@/lib/data/products"
import ProductDetail from "@/components/products/ProductDetail"

interface ProductPageProps {
  params: Promise<{ id: string }>
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params
  const product = getProductById(id)

  if (!product) notFound()

  // สินค้าหมวดเดียวกัน ยกเว้นตัวเอง, max 4 ชิ้น
  const sameCategory = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  )
  const otherProducts = PRODUCTS.filter(
    (p) => p.category !== product.category && p.id !== product.id
  )
  const relatedProducts = [...sameCategory, ...otherProducts].slice(0, 4)

  return (
    <div>
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-8 flex items-center gap-2 flex-wrap">
        <Link href="/account" className="hover:text-gray-800">Account</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-gray-800">{product.category}</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium">{product.name}</span>
      </nav>

      <ProductDetail product={product} relatedProducts={relatedProducts} />
    </div>
  )
}
