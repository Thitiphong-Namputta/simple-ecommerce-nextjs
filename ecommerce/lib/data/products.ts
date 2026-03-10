import type { Product } from "@/types"

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Wireless Noise-Cancelling Headphones",
    price: 4999,
    originalPrice: 7999,
    discountPercent: 40,
    image: "/placeholder.png",
    category: "Electronics",
    description: "Premium wireless headphones with active noise cancellation and 30-hour battery life.",
    stock: 25,
  },
  {
    id: "2",
    name: "Running Shoes Pro",
    price: 8999,
    originalPrice: 12999,
    discountPercent: 35,
    image: "/placeholder.png",
    category: "Sports",
    description: "Lightweight and breathable running shoes with responsive cushioning.",
    stock: 40,
  },
  {
    id: "3",
    name: "Classic Cotton T-Shirt",
    price: 1499,
    originalPrice: 2499,
    discountPercent: 40,
    image: "/placeholder.png",
    category: "Clothing",
    description: "Comfortable 100% cotton t-shirt available in multiple colors.",
    stock: 100,
  },
  {
    id: "4",
    name: "Smart Watch Series X",
    price: 19999,
    originalPrice: 29999,
    discountPercent: 33,
    image: "/placeholder.png",
    category: "Electronics",
    description: "Advanced smartwatch with health monitoring, GPS, and 7-day battery.",
    stock: 15,
  },
  {
    id: "5",
    name: "Yoga Mat Premium",
    price: 2999,
    originalPrice: 4999,
    discountPercent: 40,
    image: "/placeholder.png",
    category: "Sports",
    description: "Non-slip eco-friendly yoga mat with alignment lines and carrying strap.",
    stock: 60,
  },
  {
    id: "6",
    name: "Slim Fit Jeans",
    price: 5999,
    image: "/placeholder.png",
    category: "Clothing",
    description: "Modern slim fit jeans made from stretch denim for all-day comfort.",
    stock: 75,
  },
  {
    id: "7",
    name: "Bluetooth Speaker",
    price: 4499,
    image: "/placeholder.png",
    category: "Electronics",
    description: "Portable waterproof Bluetooth speaker with 360° surround sound.",
    stock: 35,
  },
  {
    id: "8",
    name: "Leather Wallet",
    price: 3499,
    image: "/placeholder.png",
    category: "Accessories",
    description: "Slim genuine leather bifold wallet with RFID blocking technology.",
    stock: 50,
  },
  {
    id: "9",
    name: "Coffee Maker Deluxe",
    price: 8999,
    isNew: true,
    image: "/placeholder.png",
    category: "Home",
    description: "Programmable coffee maker with thermal carafe and built-in grinder.",
    stock: 20,
  },
  {
    id: "10",
    name: "Backpack 30L",
    price: 6999,
    isNew: true,
    image: "/placeholder.png",
    category: "Accessories",
    description: "Water-resistant 30L backpack with laptop compartment and ergonomic straps.",
    stock: 45,
  },
  {
    id: "11",
    name: "Wireless Gaming Mouse",
    price: 5499,
    isNew: true,
    image: "/placeholder.png",
    category: "Electronics",
    description: "High-precision wireless gaming mouse with customizable RGB lighting.",
    stock: 30,
  },
  {
    id: "12",
    name: "Ceramic Plant Pot Set",
    price: 2999,
    isNew: true,
    image: "/placeholder.png",
    category: "Home",
    description: "Set of 3 minimalist ceramic plant pots in various sizes with drainage holes.",
    stock: 0,
  },
]

export const FLASH_SALE_PRODUCTS = PRODUCTS.slice(0, 5)
export const NEW_ARRIVAL_PRODUCTS = PRODUCTS.slice(8, 12)

export const CATEGORIES_DISPLAY = [
  { name: "Phones",        icon: "Smartphone" },
  { name: "Computers",     icon: "Monitor" },
  { name: "SmartWatch",    icon: "Watch" },
  { name: "Camera",        icon: "Camera" },
  { name: "HeadPhones",    icon: "Headphones" },
  { name: "Gaming",        icon: "Gamepad2" },
  { name: "Clothing",      icon: "Shirt" },
  { name: "Sports",        icon: "Dumbbell" },
  { name: "Home",          icon: "Home" },
  { name: "Accessories",   icon: "Briefcase" },
  { name: "Medicine",      icon: "Pill" },
  { name: "Baby & Toys",   icon: "Baby" },
]

export const CATEGORIES = [...new Set(PRODUCTS.map((p) => p.category))]

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id)
}

export function getProductsByCategory(category: string): Product[] {
  return PRODUCTS.filter((p) => p.category === category)
}
