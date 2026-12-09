import { useRef } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { useStore } from '../store'

export function CartBadge() {
  const renders = useRef(0)
  renders.current += 1
  const { count, total } = useStore(useShallow((state) => ({
    count: state.cart.items.length,
    total: state.cart.getFinalTotal()
  })))
  return <div className="badge">Корзина: {count} | {total} ₽ <small>рендеры: {renders.current}</small></div>
}
