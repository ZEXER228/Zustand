import { bikes } from './data/bikes'

export const selectFilteredBikes = (state) => bikes.filter((bike) => {
  const matchesQuery = bike.title.toLowerCase().includes(state.ui.query.toLowerCase())
  const matchesType = state.ui.type === 'Все' || bike.type === state.ui.type
  return matchesQuery && matchesType
})
