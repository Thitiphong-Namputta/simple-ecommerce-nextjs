"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"
import ProductCard from "@/components/products/ProductCard"
import CountdownTimer from "./CountdownTimer"
import type { Product } from "@/types"

const ARROW_CLASS =
  "static translate-x-0 translate-y-0 w-9 h-9 rounded-full bg-gray-100 border-0 hover:bg-primary hover:text-white transition-colors"

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
})

interface FlashSalesProps {
  products: Product[]
}

export default function FlashSales({ products }: FlashSalesProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Carousel opts={{ align: "start" }}>
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-end gap-4 mb-6">
          <motion.div {...fadeUp(0)} className="flex items-center gap-3">
            <div className="w-4 h-9 bg-primary rounded-sm" />
            <div>
              <p className="text-primary text-sm font-semibold">{"Today's"}</p>
              <h2 className="text-2xl font-bold leading-none">Flash Sales</h2>
            </div>
          </motion.div>

          <motion.div {...fadeUp(0.1)} className="sm:ml-6">
            <CountdownTimer days={3} hours={23} minutes={19} seconds={56} />
          </motion.div>

          <motion.div {...fadeUp(0.2)} className="flex gap-2 sm:ml-auto">
            <CarouselPrevious className={ARROW_CLASS} />
            <CarouselNext className={ARROW_CLASS} />
          </motion.div>
        </div>

        {/* Product list */}
        <CarouselContent className="-ml-4">
          {products.map((product) => (
            <CarouselItem key={product.id} className="pl-4 basis-56 shrink-0">
              <ProductCard product={product} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex justify-center mt-8"
      >
        <Button asChild className="px-12">
          <Link href="/products">View All Products</Link>
        </Button>
      </motion.div>
    </motion.section>
  )
}
