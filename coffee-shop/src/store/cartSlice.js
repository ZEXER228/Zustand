export const createCartSlice = (set, get) => ({
  cart: {
    items: [],
    addItem: (drink) => set((state) => {
      const item = state.cart.items.find((entry) => entry.id === drink.id)
      if (item) item.qty += 1
      else state.cart.items.push({ ...drink, qty: 1, size: 'M' })
    }, false, 'cart/addItem'),
    setQty: (id, qty) => set((state) => {
      const item = state.cart.items.find((entry) => entry.id === id)
      if (item) item.qty = Math.max(1, Number(qty) || 1)
    }, false, 'cart/setQty'),
    removeItem: (id) => set((state) => {
      state.cart.items = state.cart.items.filter((item) => item.id !== id)
    }, false, 'cart/removeItem'),
    clear: () => set((state) => {
      state.cart.items = []
    }, false, 'cart/clear'),
    getFinalTotal: () => {
      const total = get().cart.items.reduce((sum, item) => sum + item.price * item.qty, 0)
      return get().auth.user ? Math.round(total * 0.9) : total
    }
  }
})
