import type { Product } from '../types'

interface Props {
  products: Product[]
  onAdd: (p: Product) => void
}

export default function ProductList({ products, onAdd }: Props) {
  return (
    <div>
      <h3>Menu</h3>
      {products.map(p => (
        <div key={p.id} style={{ borderBottom: '1px solid #eee', padding: 8 }}>
          <b>{p.name}</b> - {p.price}
          <button onClick={() => onAdd(p)} style={{ marginLeft: 10 }}>Add</button>
        </div>
      ))}
    </div>
  )
}