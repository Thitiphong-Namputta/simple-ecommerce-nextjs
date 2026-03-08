export interface Product {
  id: string
  name: string
  price: number // in cents (e.g. 7999 = $79.99)
  image: string
  category: string
  description: string
  stock: number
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
