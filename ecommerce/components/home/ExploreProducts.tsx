"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"
import ProductCard from "@/components/products/ProductCard"
import SectionHeader from "./SectionHeader"
import type { Product } from "@/types"

const ARROW_CLASS =
  "static translate-x-0 translate-y-0 w-9 h-9 rounded-full bg-gray-100 border-0 hover:bg-primary hover:text-white transition-colors"

interface ExploreProductsProps {
  products: Product[]
}

export default function ExploreProducts({ products }: ExploreProductsProps) {
  return (
    <section>
      <Carousel opts={{ align: "start" }}>
        <SectionHeader label="Our Products" title="Explore Our Products">
          <div className="flex gap-2">
            <CarouselPrevious className={ARROW_CLASS} />
            <CarouselNext className={ARROW_CLASS} />
          </div>
        </SectionHeader>

        <CarouselContent className="-ml-4">
          {products.map((product) => (
            <CarouselItem
              key={product.id}
              className="pl-4 basis-1/2 sm:basis-1/3 lg:basis-1/4"
            >
              <ProductCard product={product} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <div className="flex justify-center mt-8">
        <Button asChild className="px-12">
          <Link href="/products">View All Products</Link>
        </Button>
      </div>
    </section>
  )
}
