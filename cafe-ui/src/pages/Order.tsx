import { useEffect, useState } from 'react'
import api from '../api/api'
import ProductList from '../components/ProductList'
import Cart, { type CartItem } from '../components/Cart'
import type { Product, Order as OrderDto } from '../types'

export default function Order() {
  const [products, setProducts] = useState<Product[]>([])
  const [cart, setCart] = useState<CartItem[]>([])

  useEffect(() => {
    api.get<Product[]>('/api/products').then(res => setProducts(res.data))
  }, [])

  const add = (p: Product) => {
    const exist = cart.find(c => c.id === p.id)
    if (exist) {
      setCart(cart.map(c => c.id === p.id ? { ...c, quantity: c.quantity + 1 } : c))
    } else {
      setCart([...cart, { ...p, quantity: 1 }])
    }
  }

  const checkout = async () => {
    const payload: OrderDto = {
      totalAmount: cart.reduce((s, c) => s + c.price * c.quantity, 0),
      items: cart.map(c => ({ productId: c.id, quantity: c.quantity }))
    }
    await api.post('/api/orders', payload)
    alert('Success')
    setCart([])
  }

  return (
    <div className="grid grid-cols-2 gap-6">
      <ProductList products={products} onAdd={add} />
      <Cart items={cart} onCheckout={checkout} />
    </div>
  )
}
