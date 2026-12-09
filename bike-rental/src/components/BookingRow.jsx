import { memo, useRef } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { useStore } from '../store'

export const BookingRow = memo(function BookingRow({ id }) {
  const renders = useRef(0)
  renders.current += 1
  const { item, setHours, removeBike } = useStore(useShallow((state) => ({
    item: state.booking.items.find((entry) => entry.id === id),
    setHours: state.booking.setHours,
    removeBike: state.booking.removeBike
  })))
  if (!item) return null
  return <li className="booking-row">
    <span>{item.title}</span>
    <input aria-label={`Часы ${item.title}`} type="number" min="1" value={item.hours} onChange={(event) => setHours(id, event.target.value)} />
    <span>{item.pricePerHour * item.hours} ₽</span>
    <button onClick={() => removeBike(id)}>Удалить</button>
    <small>рендеры: {renders.current}</small>
  </li>
})
