import { createOrder } from '../api'

export const createUiSlice = (set, get, store) => ({
  ui: {
    query: '',
    category: 'Все',
    status: 'idle',
    error: '',
    setQuery: (query) => set((state) => {
      state.ui.query = query
    }, false, 'ui/setQuery'),
    setCategory: (category) => set((state) => {
      state.ui.category = category
    }, false, 'ui/setCategory'),
    submitOrder: async () => {
      set((state) => {
        state.ui.status = 'loading'
        state.ui.error = ''
      }, false, 'ui/submitOrder/loading')
      try {
        await createOrder({ items: get().cart.items, total: get().cart.getFinalTotal() })
        set((state) => {
          state.cart.items = store.getInitialState().cart.items
          state.ui.status = 'success'
        }, false, 'ui/submitOrder/success')
      } catch (error) {
        set((state) => {
          state.ui.status = 'error'
          state.ui.error = error.message
        }, false, 'ui/submitOrder/error')
      }
    }
  }
})
