import type { Product } from '../types'

export type CartItem = Product & { quantity: number }

interface Props {
  items: CartItem[]
  onCheckout: () => void
}

export default function Cart({ items, onCheckout }: Props) {
  const total = items.reduce((s, c) => s + c.price * c.quantity, 0)

  return (
    <div>
      <h3>Cart</h3>
      {items.map((c, i) => (
        <div key={i}>{c.name} x {c.quantity}</div>
      ))}
      <h4>Total: {total}</h4>
      <button onClick={onCheckout}>Checkout</button>
    </div>
  )
}