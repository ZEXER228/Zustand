import { useShallow } from 'zustand/react/shallow'
import { useStore } from '../store'
import { CartRow } from './CartRow'

export function CartList() {
  const ids = useStore(useShallow((state) => state.cart.items.map((item) => item.id)))
  const clear = useStore((state) => state.cart.clear)
  return <section><h2>Корзина</h2>{ids.length ? <><ul>{ids.map((id) => <CartRow key={id} id={id} />)}</ul><button onClick={clear}>Очистить</button></> : <p>Корзина пуста</p>}</section>
}
