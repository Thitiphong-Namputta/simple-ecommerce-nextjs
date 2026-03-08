export interface Product {
  id: string
  name: string
  price: number // in cents (e.g. 7999 = $79.99)
  originalPrice?: number // cents, for strikethrough "was" price
  image: string
  category: string
  description: string
  stock: number
  isNew?: boolean         // drives green "NEW" badge
  discountPercent?: number // drives red "-XX%" badge (e.g. 35 = "-35%")
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface User {
  id: string
  name: string
  email: string
}
