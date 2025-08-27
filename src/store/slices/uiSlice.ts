import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface Notification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title?: string
  message: string
  timestamp: number
  duration?: number
  persistent?: boolean
  action?: {
    label: string
    onClick: () => void
  }
}

export interface Alert {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title?: string
  message: string
  timestamp: number
  dismissible?: boolean
  action?: {
    label: string
    onClick: () => void
  }
}

interface UiState {
  sidebarOpen: boolean
  loading: boolean
  notifications: Notification[]
  alerts: Alert[]
}

const initialState: UiState = {
  sidebarOpen: false,
  loading: false,
  notifications: [],
  alerts: [],
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    },
    addNotification: (state, action: PayloadAction<Omit<Notification, 'id' | 'timestamp'>>) => {
      const notification: Notification = {
        ...action.payload,
        id: `notification-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`,
        timestamp: Date.now(),
        duration: action.payload.duration || 5000,
      }
      state.notifications.push(notification)
    },
    removeNotification: (state, action: PayloadAction<string>) => {
      state.notifications = state.notifications.filter(n => n.id !== action.payload)
    },
    clearNotifications: (state) => {
      state.notifications = []
    },
    addAlert: (state, action: PayloadAction<Omit<Alert, 'id' | 'timestamp'>>) => {
      const alert: Alert = {
        ...action.payload,
        id: `alert-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`,
        timestamp: Date.now(),
        dismissible: action.payload.dismissible !== false,
      }
      state.alerts.push(alert)
    },
    removeAlert: (state, action: PayloadAction<string>) => {
      state.alerts = state.alerts.filter(a => a.id !== action.payload)
    },
    clearAlerts: (state) => {
      state.alerts = []
    },
  },
})

export const {
  setSidebarOpen,
  toggleSidebar,
  setLoading,
  addNotification,
  removeNotification,
  clearNotifications,
  addAlert,
  removeAlert,
  clearAlerts,
} = uiSlice.actions

export default uiSlice.reducer

// Selectors
export const selectSidebarOpen = (state: { ui: UiState }) => state.ui.sidebarOpen
export const selectLoading = (state: { ui: UiState }) => state.ui.loading
export const selectNotifications = (state: { ui: UiState }) => state.ui.notifications
export const selectAlerts = (state: { ui: UiState }) => state.ui.alerts
