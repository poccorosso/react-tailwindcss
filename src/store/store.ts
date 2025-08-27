import { configureStore, combineReducers } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux'

// Global slices
import themeReducer from './slices/themeSlice'
import languageReducer from './slices/languageSlice'
import uiReducer from './slices/uiSlice'

// Module registry for dynamic reducer injection
interface ModuleRegistry {
  [key: string]: any
}

const moduleRegistry: ModuleRegistry = {}

// Create root reducer with global slices
const createRootReducer = (asyncReducers: ModuleRegistry = {}) => {
  return combineReducers({
    // Global slices
    theme: themeReducer,
    language: languageReducer,
    ui: uiReducer,
    // Dynamic module reducers
    ...asyncReducers,
  })
}

// Configure store with middleware
export const store = configureStore({
  reducer: createRootReducer(),
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
  devTools: process.env.NODE_ENV !== 'production',
})

// Setup RTK Query listeners
setupListeners(store.dispatch)

// Store type definitions
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

// Typed hooks
export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector

// Dynamic reducer injection
export const injectReducer = (key: string, reducer: any) => {
  if (moduleRegistry[key]) {
    return // Already injected
  }
  
  moduleRegistry[key] = reducer
  store.replaceReducer(createRootReducer(moduleRegistry))
}

// Remove reducer (useful for code splitting and cleanup)
export const removeReducer = (key: string) => {
  if (!moduleRegistry[key]) {
    return // Not injected
  }
  
  delete moduleRegistry[key]
  store.replaceReducer(createRootReducer(moduleRegistry))
}

// Get current module registry
export const getModuleRegistry = () => ({ ...moduleRegistry })

// Module registration helper
export interface ModuleConfig {
  name: string
  reducer?: any
  api?: any
  middleware?: any[]
}

export const registerModule = (config: ModuleConfig) => {
  const { name, reducer, api } = config
  
  if (reducer) {
    injectReducer(name, reducer)
  }
  
  if (api) {
    injectReducer(`${name}Api`, api.reducer)
  }
  
  return {
    unregister: () => {
      if (reducer) removeReducer(name)
      if (api) removeReducer(`${name}Api`)
    }
  }
}

export default store
