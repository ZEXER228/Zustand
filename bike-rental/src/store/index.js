import { create } from 'zustand'
import { devtools, persist, subscribeWithSelector } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { createAuthSlice } from './authSlice'
import { createBookingSlice } from './bookingSlice'
import { createSavedSlice } from './savedSlice'
import { createUiSlice } from './uiSlice'

export const useStore = create(
  devtools(
    persist(
      subscribeWithSelector(
        immer((set, get, store) => ({
          ...createBookingSlice(set, get, store),
          ...createAuthSlice(set, get, store),
          ...createSavedSlice(set, get, store),
          ...createUiSlice(set, get, store)
        }))
      ),
      {
        name: 'bike-store',
        version: 2,
        partialize: (state) => ({
          booking: { items: state.booking.items },
          auth: { user: state.auth.user },
          saved: { ids: state.saved.ids }
        }),
        merge: (persistedState, currentState) => ({
          ...currentState,
          booking: { ...currentState.booking, ...(persistedState?.booking || {}) },
          auth: { ...currentState.auth, ...(persistedState?.auth || {}) },
          saved: { ...currentState.saved, ...(persistedState?.saved || {}) }
        }),
        migrate: (persistedState, version) => {
          if (version < 2) {
            persistedState.booking.items = persistedState.booking.items.map((item) => ({ ...item, helmet: item.helmet || false }))
          }
          return persistedState
        }
      }
    ),
    { name: 'Bike store' }
  )
)

useStore.subscribe(
  (state) => state.booking.items.length,
  (count) => console.log('Количество позиций в заявке:', count)
)
