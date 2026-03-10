"use client"

import { useState } from "react"
import { Baby, Briefcase, Camera, Dumbbell, Gamepad2, Headphones, Home, Monitor, Pill, Shirt, Smartphone, Watch } from "lucide-react"
import { CATEGORIES_DISPLAY } from "@/lib/data/products"
import SectionHeader from "./SectionHeader"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"

const ICON_MAP = {
  Smartphone,
  Monitor,
  Watch,
  Camera,
  Headphones,
  Gamepad2,
  Shirt,
  Dumbbell,
  Home,
  Briefcase,
  Pill,
  Baby,
} as const

type IconName = keyof typeof ICON_MAP

const ARROW_CLASS =
  "static translate-x-0 translate-y-0 w-9 h-9 rounded-full bg-gray-100 border-0 hover:bg-primary hover:text-white transition-colors"

export default function BrowseByCategory() {
  const [activeIndex, setActiveIndex] = useState(3)

  return (
    <section>
      <Carousel opts={{ align: "start" }}>
        <SectionHeader label="Categories" title="Browse By Category">
          <div className="flex gap-2">
            <CarouselPrevious className={ARROW_CLASS} />
            <CarouselNext className={ARROW_CLASS} />
          </div>
        </SectionHeader>

        <CarouselContent className="-ml-6">
          {CATEGORIES_DISPLAY.map((cat, i) => {
            const Icon = ICON_MAP[cat.icon as IconName]
            return (
              <CarouselItem key={cat.name} className="pl-6 basis-36 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  className={`flex flex-col items-center justify-center gap-2 w-full h-36 border rounded-lg transition-colors cursor-pointer ${
                    activeIndex === i
                      ? "bg-primary text-white border-primary"
                      : "border-gray-200 hover:bg-primary hover:text-white hover:border-primary"
                  }`}
                >
                  <Icon className="h-7 w-7" />
                  <span className="text-xs font-medium">{cat.name}</span>
                </button>
              </CarouselItem>
            )
          })}
        </CarouselContent>
      </Carousel>
    </section>
  )
}
