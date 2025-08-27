import { setupWorker } from 'msw/browser'
import { handlers } from './handlers'

// Setup MSW worker for browser
export const worker = setupWorker(...handlers)

// Start the worker in development
export const startMocking = async () => {
  if (process.env.NODE_ENV === 'development') {
    try {
      await worker.start({
        onUnhandledRequest: 'bypass',
        serviceWorker: {
          url: '/mockServiceWorker.js',
        },
      })
      console.log('🔧 MSW: Mock Service Worker started')
    } catch (error) {
      console.error('Failed to start MSW:', error)
    }
  }
}

export { handlers }
