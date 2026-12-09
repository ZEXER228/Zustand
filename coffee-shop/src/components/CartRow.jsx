import { memo, useRef } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { useStore } from '../store'

export const CartRow = memo(function CartRow({ id }) {
  const renders = useRef(0)
  renders.current += 1
  const { item, setQty, removeItem } = useStore(useShallow((state) => ({
    item: state.cart.items.find((entry) => entry.id === id),
    setQty: state.cart.setQty,
    removeItem: state.cart.removeItem
  })))
  if (!item) return null
  return <li className="cart-row">
    <span>{item.title} ({item.size})</span>
    <input aria-label={`Количество ${item.title}`} type="number" min="1" value={item.qty} onChange={(event) => setQty(id, event.target.value)} />
    <span>{item.price * item.qty} ₽</span>
    <button onClick={() => removeItem(id)}>Удалить</button>
    <small>рендеры: {renders.current}</small>
  </li>
})
