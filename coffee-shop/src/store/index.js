import { create } from 'zustand'
import { devtools, persist, subscribeWithSelector } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { createAuthSlice } from './authSlice'
import { createCartSlice } from './cartSlice'
import { createFavoritesSlice } from './favoritesSlice'
import { createUiSlice } from './uiSlice'

export const useStore = create(
  devtools(
    persist(
      subscribeWithSelector(
        immer((set, get, store) => ({
          ...createCartSlice(set, get, store),
          ...createAuthSlice(set, get, store),
          ...createFavoritesSlice(set, get, store),
          ...createUiSlice(set, get, store)
        }))
      ),
      {
        name: 'coffee-store',
        version: 2,
        partialize: (state) => ({
          cart: { items: state.cart.items },
          auth: { user: state.auth.user },
          favorites: { ids: state.favorites.ids }
        }),
        merge: (persistedState, currentState) => ({
          ...currentState,
          cart: { ...currentState.cart, ...(persistedState?.cart || {}) },
          auth: { ...currentState.auth, ...(persistedState?.auth || {}) },
          favorites: { ...currentState.favorites, ...(persistedState?.favorites || {}) }
        }),
        migrate: (persistedState, version) => {
          if (version < 2) {
            persistedState.cart.items = persistedState.cart.items.map((item) => ({ ...item, size: item.size || 'M' }))
          }
          return persistedState
        }
      }
    ),
    { name: 'Coffee store' }
  )
)

useStore.subscribe(
  (state) => state.cart.items.length,
  (count) => console.log('Количество позиций в корзине:', count)
)
