import Image from "next/image"
import Link from "next/link"
import type { Product } from "@/types"

interface NewArrivalGridProps {
  products: Product[]
}

function ArrivalTile({
  product,
  className = "",
}: {
  product: Product
  className?: string
}) {
  return (
    <Link
      href={`/products/${product.id}`}
      className={`relative group overflow-hidden rounded-lg bg-zinc-800 ${className}`}
    >
      <Image
        src={product.image}
        alt={product.name}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        unoptimized
      />
      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      {/* Text */}
      <div className="absolute bottom-4 left-4 text-white">
        <h3 className="font-bold text-base">{product.name}</h3>
        <p className="text-sm underline mt-1">Shop Now</p>
      </div>
    </Link>
  )
}

export default function NewArrivalGrid({ products }: NewArrivalGridProps) {
  const [main, ...rest] = products

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-[500px]">
      {/* Left: tall main tile */}
      {main && <ArrivalTile product={main} className="h-full" />}

      {/* Right: stacked tiles */}
      <div className="grid grid-rows-3 gap-4 h-full">
        {rest[0] && <ArrivalTile product={rest[0]} className="row-span-1" />}
        <div className="grid grid-cols-2 gap-4 row-span-2">
          {rest[1] && <ArrivalTile product={rest[1]} className="h-full" />}
          {rest[2] && <ArrivalTile product={rest[2]} className="h-full" />}
        </div>
      </div>
    </div>
  )
}
