export const createBookingSlice = (set, get) => ({
  booking: {
    items: [],
    addBike: (bike) => set((state) => {
      const item = state.booking.items.find((entry) => entry.id === bike.id)
      if (item) item.hours += 1
      else state.booking.items.push({ ...bike, hours: 1, helmet: false })
    }, false, 'booking/addBike'),
    setHours: (id, hours) => set((state) => {
      const item = state.booking.items.find((entry) => entry.id === id)
      if (item) item.hours = Math.max(1, Number(hours) || 1)
    }, false, 'booking/setHours'),
    removeBike: (id) => set((state) => {
      state.booking.items = state.booking.items.filter((item) => item.id !== id)
    }, false, 'booking/removeBike'),
    clear: () => set((state) => {
      state.booking.items = []
    }, false, 'booking/clear'),
    getFinalTotal: () => {
      const total = get().booking.items.reduce((sum, item) => sum + item.pricePerHour * item.hours, 0)
      return get().auth.user ? Math.round(total * 0.9) : total
    }
  }
})
