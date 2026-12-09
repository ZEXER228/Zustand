import { useShallow } from 'zustand/react/shallow'
import { useStore } from '../store'
import { BookingRow } from './BookingRow'

export function BookingList() {
  const ids = useStore(useShallow((state) => state.booking.items.map((item) => item.id)))
  const clear = useStore((state) => state.booking.clear)
  return <section><h2>Заявка</h2>{ids.length ? <><ul>{ids.map((id) => <BookingRow key={id} id={id} />)}</ul><button onClick={clear}>Очистить</button></> : <p>Заявка пуста</p>}</section>
}
