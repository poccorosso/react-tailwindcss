import { Provider } from 'react-redux'
import { RouterProvider } from 'react-router-dom'
import { ErrorBoundary } from '@/components/ui/error-boundary'
import { store } from './store/store'
import { router } from './router'
import { startMocking } from './mocks'
import './i18n'
import './styles/globals.css'

// Initialize MSW in development
if (process.env.NODE_ENV === 'development') {
  startMocking()
}

function App() {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>
    </ErrorBoundary>
  )
}

export default App
