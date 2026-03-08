"use client"

import { Search } from "lucide-react"
import { SidebarInput } from "@/components/ui/sidebar"

export default function SearchForm() {
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <div className="relative">
        <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <SidebarInput
          type="search"
          placeholder="ค้นหาสินค้า..."
          className="pl-8"
        />
      </div>
    </form>
  )
}
