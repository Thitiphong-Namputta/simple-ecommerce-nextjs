"use client"

import { useSession, signOut } from "next-auth/react"
import { LogOut, User, ShoppingBag, XCircle, Star, Settings } from "lucide-react"
import Link from "next/link"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function UserMenu() {
  const { data: session } = useSession()

  if (!session) {
    return (
      <Link
        href="/login"
        aria-label="เข้าสู่ระบบ"
        className="inline-flex items-center justify-center w-9 h-9 hover:bg-accent rounded-md transition-colors focus-visible:outline-none"
      >
        <User className="h-5 w-5" />
      </Link>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Account menu"
          className="relative inline-flex items-center justify-center w-9 h-9 hover:bg-accent rounded-md transition-colors focus-visible:outline-none"
        >
          <User className="h-5 w-5" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end">
        <DropdownMenuItem asChild>
          <Link href="/account" className="flex items-center gap-2 cursor-pointer">
            <Settings className="h-4 w-4" />
            Manage My Account
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/account/orders" className="flex items-center gap-2 cursor-pointer">
            <ShoppingBag className="h-4 w-4" />
            My Order
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/account/cancellations" className="flex items-center gap-2 cursor-pointer">
            <XCircle className="h-4 w-4" />
            My Cancellations
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/account/reviews" className="flex items-center gap-2 cursor-pointer">
            <Star className="h-4 w-4" />
            My Reviews
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="text-destructive focus:text-destructive cursor-pointer"
          onClick={() => signOut({ callbackUrl: "/login" })}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
