import { useEffect, useState } from 'react'
import { Link, Outlet, createBrowserRouter, redirect, useNavigate } from 'react-router-dom'
import { useShallow } from 'zustand/react/shallow'
import { CartBadge } from './components/CartBadge'
import { CartList } from './components/CartList'
import { drinks } from './data/drinks'
import { selectFilteredDrinks } from './selectors'
import { useStore } from './store'

function Layout() {
  const user = useStore((state) => state.auth.user)
  const logout = useStore((state) => state.auth.logout)
  return <main><header><Link to="/">Кофейня</Link><nav><Link to="/">Меню</Link> <Link to="/checkout">Оформление</Link></nav><CartBadge />{user ? <button onClick={logout}>Выйти ({user.name})</button> : <Link to="/login">Войти</Link>}</header><Outlet /></main>
}

function Menu() {
  const { query, category, setQuery, setCategory, ids, toggleFavorite, addItem } = useStore(useShallow((state) => ({
    query: state.ui.query,
    category: state.ui.category,
    setQuery: state.ui.setQuery,
    setCategory: state.ui.setCategory,
    ids: state.favorites.ids,
    toggleFavorite: state.favorites.toggleFavorite,
    addItem: state.cart.addItem
  })))
  const list = useStore(useShallow(selectFilteredDrinks))
  const categories = ['Все', ...new Set(drinks.map((drink) => drink.category))]
  return <><h1>Меню</h1><div className="filters"><input placeholder="Поиск" value={query} onChange={(event) => setQuery(event.target.value)} /><select value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((value) => <option key={value}>{value}</option>)}</select></div><div className="cards">{list.map((drink) => <article key={drink.id}><h3>{drink.title}</h3><p>{drink.category} · {drink.price} ₽</p><button onClick={() => addItem(drink)}>В корзину</button><button onClick={() => toggleFavorite(drink.id)}>{ids.includes(drink.id) ? '★' : '☆'}</button></article>)}</div></>
}

function Login() {
  const [name, setName] = useState('')
  const login = useStore((state) => state.auth.login)
  const navigate = useNavigate()
  const submit = (event) => { event.preventDefault(); login(name); navigate('/checkout') }
  return <form onSubmit={submit}><h1>Вход</h1><input required placeholder="Имя" value={name} onChange={(event) => setName(event.target.value)} /><button>Войти</button></form>
}

function Checkout() {
  const { user, status, error, submitOrder } = useStore(useShallow((state) => ({ user: state.auth.user, status: state.ui.status, error: state.ui.error, submitOrder: state.ui.submitOrder })))
  const navigate = useNavigate()
  useEffect(() => { if (!user) navigate('/login', { replace: true }) }, [user, navigate])
  return <><h1>Оформление заказа</h1><CartList /><button disabled={status === 'loading'} onClick={submitOrder}>{status === 'loading' ? 'Отправка...' : 'Оформить заказ'}</button>{status === 'success' && <p className="success">Заказ успешно отправлен</p>}{status === 'error' && <p className="error">{error}</p>}</>
}

export const router = createBrowserRouter([{ element: <Layout />, children: [
  { path: '/', element: <Menu /> },
  { path: '/login', element: <Login /> },
  { path: '/checkout', loader: () => useStore.getState().auth.user ? null : redirect('/login'), element: <Checkout /> }
] }])
