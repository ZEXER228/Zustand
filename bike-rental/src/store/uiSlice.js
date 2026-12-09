import { createBooking } from '../api'

export const createUiSlice = (set, get, store) => ({
  ui: {
    query: '',
    type: 'Все',
    status: 'idle',
    error: '',
    setQuery: (query) => set((state) => {
      state.ui.query = query
    }, false, 'ui/setQuery'),
    setType: (type) => set((state) => {
      state.ui.type = type
    }, false, 'ui/setType'),
    submitBooking: async () => {
      set((state) => {
        state.ui.status = 'loading'
        state.ui.error = ''
      }, false, 'ui/submitBooking/loading')
      try {
        await createBooking({ items: get().booking.items, total: get().booking.getFinalTotal() })
        set((state) => {
          state.booking.items = store.getInitialState().booking.items
          state.ui.status = 'success'
        }, false, 'ui/submitBooking/success')
      } catch (error) {
        set((state) => {
          state.ui.status = 'error'
          state.ui.error = error.message
        }, false, 'ui/submitBooking/error')
      }
    }
  }
})
