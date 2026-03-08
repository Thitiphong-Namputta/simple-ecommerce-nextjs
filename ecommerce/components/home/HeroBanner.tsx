import Image from "next/image"
import Link from "next/link"

export default function HeroBanner() {
  return (
    <div className="-mx-4 -mt-4 md:-mx-6 md:-mt-6 bg-zinc-900 text-white overflow-hidden">
      <div className="flex flex-col md:flex-row items-center min-h-[340px] px-8 md:px-16 py-10 max-w-7xl mx-auto">
        {/* Left: Text content */}
        <div className="flex-1 z-10">
          <div className="flex items-center gap-3 mb-4">
            <Image
              src="/placeholder.png"
              alt="Apple"
              width={20}
              height={24}
              className="invert"
              unoptimized
            />
            <span className="text-white/70 text-sm">iPhone 14 Series</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
            Up to 10%<br />off Voucher
          </h1>
          <Link
            href="/products"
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
              alt="iPhone 14"
              fill
              className="object-contain drop-shadow-2xl"
              unoptimized
            />
          </div>
        </div>
      </div>

      {/* Carousel dots */}
      <div className="flex justify-center gap-2 pb-6">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={`rounded-full transition-all ${
              i === 0 ? "w-5 h-2.5 bg-primary" : "w-2.5 h-2.5 bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
