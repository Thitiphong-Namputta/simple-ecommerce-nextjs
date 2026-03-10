"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"

const SLIDES = [
  {
    brand: "iPhone 14 Series",
    title: "Up to 10%\noff Voucher",
    href: "/products",
    bg: "bg-zinc-900",
  },
  {
    brand: "Samsung Galaxy S23",
    title: "New Arrivals\nUp to 20% off",
    href: "/products",
    bg: "bg-slate-800",
  },
  {
    brand: "Sony PlayStation 5",
    title: "Gaming Gear\nBig Discounts",
    href: "/products",
    bg: "bg-neutral-900",
  },
  {
    brand: "Apple MacBook Pro",
    title: "Laptops &\nAccessories",
    href: "/products",
    bg: "bg-stone-900",
  },
]

const INTERVAL = 4000

export default function HeroBanner() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  useEffect(() => {
    const id = setInterval(() => {
      setDirection(1)
      setCurrent((c) => (c + 1) % SLIDES.length)
    }, INTERVAL)
    return () => clearInterval(id)
  }, [])

  const goTo = (index: number) => {
    setDirection(index > current ? 1 : -1)
    setCurrent(index)
  }

  const slide = SLIDES[current]

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? "100%" : "-100%", opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? "-100%" : "100%", opacity: 0 }),
  }

  return (
    <div className="-mx-4 -mt-4 md:-mx-6 md:-mt-6 overflow-hidden">
      <div className={`relative text-white transition-colors duration-700 ${slide.bg}`}>
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={current}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.45, ease: "easeInOut" }}
            className="flex flex-col md:flex-row items-center min-h-85 px-8 md:px-16 py-10 max-w-7xl mx-auto"
          >
            {/* Left: Text content */}
            <div className="flex-1 z-10">
              <div className="flex items-center gap-3 mb-4">
                <Image
                  src="/placeholder.png"
                  alt={slide.brand}
                  width={20}
                  height={24}
                  className="invert"
                  unoptimized
                />
                <span className="text-white/70 text-sm">{slide.brand}</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6 whitespace-pre-line">
                {slide.title}
              </h1>
              <Link
                href={slide.href}
                className="inline-flex items-center gap-2 text-white border-b border-white pb-0.5 hover:text-primary hover:border-primary transition-colors font-medium"
              >
                Shop Now →
              </Link>
            </div>

            {/* Right: Product image */}
            <div className="flex-1 flex justify-center items-end mt-8 md:mt-0">
              <div className="relative w-64 h-64 md:w-80 md:h-80">
                <Image
                  src="/placeholder.png"
                  alt={slide.brand}
                  fill
                  className="object-contain drop-shadow-2xl"
                  unoptimized
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots */}
      <div className={`flex justify-center gap-2 pb-6 pt-2 ${slide.bg} transition-colors duration-700`}>
        {SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => goTo(i)}
            className={`rounded-full transition-all duration-300 ${
              i === current ? "w-5 h-2.5 bg-primary" : "w-2.5 h-2.5 bg-white/40 hover:bg-white/60"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
