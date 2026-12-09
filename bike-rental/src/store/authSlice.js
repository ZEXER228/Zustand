export const createAuthSlice = (set) => ({
  auth: {
    user: null,
    login: (name) => set((state) => {
      state.auth.user = { name: name.trim() || 'Гость' }
    }, false, 'auth/login'),
    logout: () => set((state) => {
      state.auth.user = null
    }, false, 'auth/logout')
  }
})
