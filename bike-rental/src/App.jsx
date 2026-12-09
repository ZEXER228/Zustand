import { useEffect, useState } from 'react'
import { Link, Outlet, createBrowserRouter, redirect, useNavigate } from 'react-router-dom'
import { useShallow } from 'zustand/react/shallow'
import { BookingBadge } from './components/BookingBadge'
import { BookingList } from './components/BookingList'
import { bikes } from './data/bikes'
import { selectFilteredBikes } from './selectors'
import { useStore } from './store'

function Layout() {
  const user = useStore((state) => state.auth.user)
  const logout = useStore((state) => state.auth.logout)
  return <main><header><Link to="/">Прокат велосипедов</Link><nav><Link to="/">Велосипеды</Link> <Link to="/confirm">Подтверждение</Link></nav><BookingBadge />{user ? <button onClick={logout}>Выйти ({user.name})</button> : <Link to="/login">Войти</Link>}</header><Outlet /></main>
}

function Catalog() {
  const { query, type, setQuery, setType, ids, toggleSaved, addBike } = useStore(useShallow((state) => ({
    query: state.ui.query,
    type: state.ui.type,
    setQuery: state.ui.setQuery,
    setType: state.ui.setType,
    ids: state.saved.ids,
    toggleSaved: state.saved.toggleSaved,
    addBike: state.booking.addBike
  })))
  const list = useStore(useShallow(selectFilteredBikes))
  const types = ['Все', ...new Set(bikes.map((bike) => bike.type))]
  return <><h1>Велосипеды</h1><div className="filters"><input placeholder="Поиск" value={query} onChange={(event) => setQuery(event.target.value)} /><select value={type} onChange={(event) => setType(event.target.value)}>{types.map((value) => <option key={value}>{value}</option>)}</select></div><div className="cards">{list.map((bike) => <article key={bike.id}><h3>{bike.title}</h3><p>{bike.type} · {bike.pricePerHour} ₽/час</p><button onClick={() => addBike(bike)}>В заявку</button><button onClick={() => toggleSaved(bike.id)}>{ids.includes(bike.id) ? '★' : '☆'}</button></article>)}</div></>
}

function Login() {
  const [name, setName] = useState('')
  const login = useStore((state) => state.auth.login)
  const navigate = useNavigate()
  const submit = (event) => { event.preventDefault(); login(name); navigate('/confirm') }
  return <form onSubmit={submit}><h1>Вход</h1><input required placeholder="Имя" value={name} onChange={(event) => setName(event.target.value)} /><button>Войти</button></form>
}

function Confirm() {
  const { user, status, error, submitBooking } = useStore(useShallow((state) => ({ user: state.auth.user, status: state.ui.status, error: state.ui.error, submitBooking: state.ui.submitBooking })))
  const navigate = useNavigate()
  useEffect(() => { if (!user) navigate('/login', { replace: true }) }, [user, navigate])
  return <><h1>Подтверждение заявки</h1><BookingList /><button disabled={status === 'loading'} onClick={submitBooking}>{status === 'loading' ? 'Отправка...' : 'Отправить заявку'}</button>{status === 'success' && <p className="success">Заявка успешно отправлена</p>}{status === 'error' && <p className="error">{error}</p>}</>
}

export const router = createBrowserRouter([{ element: <Layout />, children: [
  { path: '/', element: <Catalog /> },
  { path: '/login', element: <Login /> },
  { path: '/confirm', loader: () => useStore.getState().auth.user ? null : redirect('/login'), element: <Confirm /> }
] }])
