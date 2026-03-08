"use client"

import { useRef } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import ProductCard from "@/components/products/ProductCard"
import SectionHeader from "./SectionHeader"
import CountdownTimer from "./CountdownTimer"
import type { Product } from "@/types"

interface FlashSalesProps {
  products: Product[]
}

export default function FlashSales({ products }: FlashSalesProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return
    scrollRef.current.scrollBy({ left: dir === "left" ? -300 : 300, behavior: "smooth" })
  }

  return (
    <section>
      <div className="flex flex-col sm:flex-row sm:items-end gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-4 h-9 bg-primary rounded-sm" />
          <div>
            <p className="text-primary text-sm font-semibold">{"Today's"}</p>
            <h2 className="text-2xl font-bold leading-none">Flash Sales</h2>
          </div>
        </div>
        <div className="sm:ml-6">
          <CountdownTimer days={3} hours={23} minutes={19} seconds={56} />
        </div>
        <div className="flex gap-2 sm:ml-auto">
          <button
            type="button"
            onClick={() => scroll("left")}
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-primary hover:text-white transition-colors flex items-center justify-center"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-primary hover:text-white transition-colors flex items-center justify-center"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Horizontal scroll product list */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" } as React.CSSProperties}
      >
        {products.map((product) => (
          <div key={product.id} className="snap-start flex-shrink-0 w-56">
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-8">
        <Button asChild className="px-12">
          <Link href="/products">View All Products</Link>
        </Button>
      </div>
    </section>
  )
}
