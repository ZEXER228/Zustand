import { useRef } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { useStore } from '../store'

export function BookingBadge() {
  const renders = useRef(0)
  renders.current += 1
  const { count, total } = useStore(useShallow((state) => ({
    count: state.booking.items.length,
    total: state.booking.getFinalTotal()
  })))
  return <div className="badge">Заявка: {count} | {total} ₽ <small>рендеры: {renders.current}</small></div>
}
