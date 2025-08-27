import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useAppSelector, useAppDispatch } from '@/store'
import {
  selectAlerts,
  selectNotifications,
  removeAlert,
  removeNotification,
  addAlert,
  addNotification,
  type Alert,
  type Notification
} from '@/store/slices/uiSlice'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils/cn'

interface AlertItemProps {
  alert: Alert
  onDismiss: (id: string) => void
}

function AlertItem({ alert, onDismiss }: AlertItemProps) {
  const { t } = useTranslation()

  const getAlertStyles = () => {
    switch (alert.type) {
      case 'success':
        return 'border-green-200 bg-green-50 text-green-800 dark:border-green-800 dark:bg-green-900/20 dark:text-green-200'
      case 'error':
        return 'border-red-200 bg-red-50 text-red-800 dark:border-red-800 dark:bg-red-900/20 dark:text-red-200'
      case 'warning':
        return 'border-yellow-200 bg-yellow-50 text-yellow-800 dark:border-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200'
      case 'info':
        return 'border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-800 dark:bg-blue-900/20 dark:text-blue-200'
      default:
        return 'border-gray-200 bg-gray-50 text-gray-800 dark:border-gray-800 dark:bg-gray-900/20 dark:text-gray-200'
    }
  }

  const getIcon = () => {
    switch (alert.type) {
      case 'success':
        return '✅'
      case 'error':
        return '❌'
      case 'warning':
        return '⚠️'
      case 'info':
        return 'ℹ️'
      default:
        return 'ℹ️'
    }
  }

  return (
    <div className={cn('border rounded-lg p-4', getAlertStyles())}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3">
          <span className="text-lg">{getIcon()}</span>
          <div className="flex-1">
            {alert.title && (
              <h4 className="font-semibold text-sm mb-1">{alert.title}</h4>
            )}
            <p className="text-sm">{alert.message}</p>
            {alert.action && (
              <Button
                size="sm"
                variant="outline"
                className="mt-2"
                onClick={alert.action.onClick}
              >
                {alert.action.label}
              </Button>
            )}
          </div>
        </div>
        {alert.dismissible && (
          <Button
            size="sm"
            variant="ghost"
            className="h-6 w-6 p-0 hover:bg-transparent"
            onClick={() => onDismiss(alert.id)}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </Button>
        )}
      </div>
    </div>
  )
}

interface NotificationItemProps {
  notification: Notification
  onDismiss: (id: string) => void
}

function NotificationItem({ notification, onDismiss }: NotificationItemProps) {
  const getNotificationStyles = () => {
    switch (notification.type) {
      case 'success':
        return 'bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-200'
      case 'error':
        return 'bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-200'
      case 'warning':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800 dark:bg-yellow-900/20 dark:border-yellow-800 dark:text-yellow-200'
      case 'info':
        return 'bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-200'
      default:
        return 'bg-gray-50 border-gray-200 text-gray-800 dark:bg-gray-900/20 dark:border-gray-800 dark:text-gray-200'
    }
  }

  const getIcon = () => {
    switch (notification.type) {
      case 'success':
        return '✅'
      case 'error':
        return '❌'
      case 'warning':
        return '⚠️'
      case 'info':
        return 'ℹ️'
      default:
        return 'ℹ️'
    }
  }

  return (
    <div
      className={cn(
        'flex items-center justify-between p-4 rounded-lg border shadow-sm animate-slide-in-from-top',
        getNotificationStyles()
      )}
    >
      <div className="flex items-center space-x-3">
        <span className="text-lg">{getIcon()}</span>
        <div>
          {notification.title && (
            <p className="text-sm font-semibold">{notification.title}</p>
          )}
          <p className="text-sm">{notification.message}</p>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        {notification.action && (
          <Button
            size="sm"
            variant="outline"
            onClick={notification.action.onClick}
          >
            {notification.action.label}
          </Button>
        )}
        <button
          onClick={() => onDismiss(notification.id)}
          className="text-current hover:opacity-70 transition-opacity"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  )
}

// Page-level alerts (displayed at top of page)
export function AlertContainer({ className }: { className?: string }) {
  const alerts = useAppSelector(selectAlerts)
  const dispatch = useAppDispatch()

  const handleDismiss = (id: string) => {
    dispatch(removeAlert(id))
  }

  if (alerts.length === 0) {
    return null
  }

  return (
    <div className={cn('space-y-3 mb-6', className)}>
      {alerts.map((alert) => (
        <AlertItem
          key={alert.id}
          alert={alert}
          onDismiss={handleDismiss}
        />
      ))}
    </div>
  )
}

// Toast notifications (floating)
export function NotificationContainer() {
  const notifications = useAppSelector(selectNotifications)
  const dispatch = useAppDispatch()

  const handleDismiss = (id: string) => {
    dispatch(removeNotification(id))
  }

  // Auto-dismiss notifications
  useEffect(() => {
    notifications.forEach((notification) => {
      if (!notification.persistent && notification.duration) {
        const timer = setTimeout(() => {
          dispatch(removeNotification(notification.id))
        }, notification.duration)

        return () => clearTimeout(timer)
      }
    })
  }, [notifications, dispatch])

  if (notifications.length === 0) {
    return null
  }

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm w-full">
      {notifications.map((notification) => (
        <NotificationItem
          key={notification.id}
          notification={notification}
          onDismiss={handleDismiss}
        />
      ))}
    </div>
  )
}

// Hook for easy notification/alert creation
export function useNotifications() {
  const dispatch = useAppDispatch()

  const showNotification = (notification: Omit<Notification, 'id' | 'timestamp'>) => {
    dispatch(addNotification(notification))
  }

  const showAlert = (alert: Omit<Alert, 'id' | 'timestamp'>) => {
    dispatch(addAlert(alert))
  }

  const showApiError = (error: any, title = 'API Error') => {
    const message = error?.response?.data?.message || error?.message || 'An unexpected error occurred'
    
    showAlert({
      type: 'error',
      title,
      message,
      dismissible: true,
    })
  }

  const showApiSuccess = (message: string, title = 'Success') => {
    showNotification({
      type: 'success',
      title,
      message,
      duration: 3000,
    })
  }

  return {
    showNotification,
    showAlert,
    showApiError,
    showApiSuccess,
  }
}
