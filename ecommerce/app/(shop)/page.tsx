import { PRODUCTS } from "@/lib/data/products"
import ProductGrid from "@/components/products/ProductGrid"

export default function HomePage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">สินค้าแนะนำ</h1>
        <p className="text-muted-foreground mt-1">เลือกสินค้าคุณภาพดีในราคาที่คุ้มค่า</p>
      </div>
      <ProductGrid products={PRODUCTS} />
    </div>
  )
}
