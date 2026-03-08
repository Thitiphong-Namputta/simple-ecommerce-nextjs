import Image from "next/image"
import { PRODUCTS } from "@/lib/data/products"
import CountdownTimer from "./CountdownTimer"

const speaker = PRODUCTS[6] // Bluetooth Speaker

export default function MusicPromoBanner() {
  return (
    <div className="-mx-4 md:-mx-6 bg-zinc-900 text-white overflow-hidden">
      <div className="flex flex-col md:flex-row items-center px-8 md:px-16 py-10 max-w-7xl mx-auto gap-8">
        {/* Left: Text content */}
        <div className="flex-1">
          <p className="text-primary text-sm font-semibold mb-2">Categories</p>
          <h2 className="text-2xl md:text-4xl font-bold leading-tight mb-6">
            Enhance Your<br />Music Experience
          </h2>
          <div className="mb-6">
            <CountdownTimer days={5} hours={23} minutes={59} seconds={35} />
          </div>
          <button
            type="button"
            className="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-2.5 rounded transition-colors"
          >
            Buy Now!
          </button>
        </div>

        {/* Right: Speaker image */}
        <div className="flex-1 flex justify-center">
          <div className="relative w-56 h-56 md:w-72 md:h-72">
            <Image
              src={speaker.image}
              alt={speaker.name}
              fill
              className="object-contain drop-shadow-2xl"
              unoptimized
            />
          </div>
        </div>
      </div>
    </div>
  )
}
