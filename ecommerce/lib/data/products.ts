import type { Product } from "@/types"

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Wireless Noise-Cancelling Headphones",
    price: 7999,
    image: "https://picsum.photos/seed/prod1/400/300",
    category: "Electronics",
    description: "Premium wireless headphones with active noise cancellation and 30-hour battery life.",
    stock: 25,
  },
  {
    id: "2",
    name: "Running Shoes Pro",
    price: 12999,
    image: "https://picsum.photos/seed/prod2/400/300",
    category: "Sports",
    description: "Lightweight and breathable running shoes with responsive cushioning.",
    stock: 40,
  },
  {
    id: "3",
    name: "Classic Cotton T-Shirt",
    price: 2499,
    image: "https://picsum.photos/seed/prod3/400/300",
    category: "Clothing",
    description: "Comfortable 100% cotton t-shirt available in multiple colors.",
    stock: 100,
  },
  {
    id: "4",
    name: "Smart Watch Series X",
    price: 29999,
    image: "https://picsum.photos/seed/prod4/400/300",
    category: "Electronics",
    description: "Advanced smartwatch with health monitoring, GPS, and 7-day battery.",
    stock: 15,
  },
  {
    id: "5",
    name: "Yoga Mat Premium",
    price: 4999,
    image: "https://picsum.photos/seed/prod5/400/300",
    category: "Sports",
    description: "Non-slip eco-friendly yoga mat with alignment lines and carrying strap.",
    stock: 60,
  },
  {
    id: "6",
    name: "Slim Fit Jeans",
    price: 5999,
    image: "https://picsum.photos/seed/prod6/400/300",
    category: "Clothing",
    description: "Modern slim fit jeans made from stretch denim for all-day comfort.",
    stock: 75,
  },
  {
    id: "7",
    name: "Bluetooth Speaker",
    price: 4499,
    image: "https://picsum.photos/seed/prod7/400/300",
    category: "Electronics",
    description: "Portable waterproof Bluetooth speaker with 360° surround sound.",
    stock: 35,
  },
  {
    id: "8",
    name: "Leather Wallet",
    price: 3499,
    image: "https://picsum.photos/seed/prod8/400/300",
    category: "Accessories",
    description: "Slim genuine leather bifold wallet with RFID blocking technology.",
    stock: 50,
  },
  {
    id: "9",
    name: "Coffee Maker Deluxe",
    price: 8999,
    image: "https://picsum.photos/seed/prod9/400/300",
    category: "Home",
    description: "Programmable coffee maker with thermal carafe and built-in grinder.",
    stock: 20,
  },
  {
    id: "10",
    name: "Backpack 30L",
    price: 6999,
    image: "https://picsum.photos/seed/prod10/400/300",
    category: "Accessories",
    description: "Water-resistant 30L backpack with laptop compartment and ergonomic straps.",
    stock: 45,
  },
  {
    id: "11",
    name: "Wireless Gaming Mouse",
    price: 5499,
    image: "https://picsum.photos/seed/prod11/400/300",
    category: "Electronics",
    description: "High-precision wireless gaming mouse with customizable RGB lighting.",
    stock: 30,
  },
  {
    id: "12",
    name: "Ceramic Plant Pot Set",
    price: 2999,
    image: "https://picsum.photos/seed/prod12/400/300",
    category: "Home",
    description: "Set of 3 minimalist ceramic plant pots in various sizes with drainage holes.",
    stock: 0,
  },
]

export const CATEGORIES = [...new Set(PRODUCTS.map((p) => p.category))]

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id)
}

export function getProductsByCategory(category: string): Product[] {
  return PRODUCTS.filter((p) => p.category === category)
}
