"use client"

import { Heart } from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { useWishlist } from "./WishlistProvider"

export default function WishlistIcon() {
  const store = useWishlist()
  const count = store((s) => s.items.length)

  return (
    <Link href="/wishlist" className="relative inline-flex items-center justify-center w-9 h-9 hover:bg-accent rounded-md transition-colors">
      <Heart className="h-5 w-5" />
      {count > 0 && (
        <Badge
          variant="destructive"
          className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
        >
          {count > 99 ? "99+" : count}
        </Badge>
      )}
    </Link>
  )
}
