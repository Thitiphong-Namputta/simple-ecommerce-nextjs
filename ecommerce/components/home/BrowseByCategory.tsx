import { Camera, Gamepad2, Headphones, Monitor, Smartphone, Watch } from "lucide-react"
import { CATEGORIES_DISPLAY } from "@/lib/data/products"
import SectionHeader from "./SectionHeader"

const ICON_MAP = {
  Smartphone,
  Monitor,
  Watch,
  Camera,
  Headphones,
  Gamepad2,
} as const

type IconName = keyof typeof ICON_MAP

export default function BrowseByCategory() {
  return (
    <section>
      <SectionHeader label="Categories" title="Browse By Category" />
      <div
        className="flex gap-4 overflow-x-auto pb-2"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" } as React.CSSProperties}
      >
        {CATEGORIES_DISPLAY.map((cat, i) => {
          const Icon = ICON_MAP[cat.icon as IconName]
          const isActive = i === 3 // Camera active by default to match design
          return (
            <button
              key={cat.name}
              type="button"
              className={`flex flex-col items-center justify-center gap-2 min-w-[96px] h-24 border rounded-lg transition-colors cursor-pointer flex-shrink-0 ${
                isActive
                  ? "bg-primary text-white border-primary"
                  : "border-gray-200 hover:bg-primary hover:text-white hover:border-primary"
              }`}
            >
              <Icon className="h-7 w-7" />
              <span className="text-xs font-medium">{cat.name}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
