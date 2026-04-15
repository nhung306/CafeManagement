export type Role = 'Admin' | 'Staff'

export interface User {
  username: string
  role: Role
  token?: string
}

export interface Product {
  id: number
  name: string
  price: number
  stock: number
}

export interface OrderItem {
  productId: number
  quantity: number
}

export interface Order {
  totalAmount: number
  items: OrderItem[]
}