import { drinks } from './data/drinks'

export const selectFilteredDrinks = (state) => drinks.filter((drink) => {
  const matchesQuery = drink.title.toLowerCase().includes(state.ui.query.toLowerCase())
  const matchesCategory = state.ui.category === 'Все' || drink.category === state.ui.category
  return matchesQuery && matchesCategory
})
