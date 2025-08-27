import { useRouteError, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface RouteError {
  status?: number
  statusText?: string
  message?: string
  data?: any
}

export default function ErrorPage() {
  const { t } = useTranslation()
  const error = useRouteError() as RouteError

  const getErrorInfo = () => {
    if (error?.status) {
      switch (error.status) {
        case 404:
          return {
            title: 'Page Not Found',
            description: 'The page you\'re looking for doesn\'t exist or has been moved.',
            icon: '🔍',
            suggestions: [
              'Check the URL for typos',
              'Go back to the previous page',
              'Visit our homepage',
              'Use the navigation menu'
            ]
          }
        case 403:
          return {
            title: 'Access Forbidden',
            description: 'You don\'t have permission to access this resource.',
            icon: '🚫',
            suggestions: [
              'Check if you\'re logged in',
              'Contact an administrator',
              'Go back to the previous page'
            ]
          }
        case 500:
          return {
            title: 'Internal Server Error',
            description: 'Something went wrong on our end. Please try again later.',
            icon: '⚠️',
            suggestions: [
              'Refresh the page',
              'Try again in a few minutes',
              'Contact support if the problem persists'
            ]
          }
        default:
          return {
            title: `Error ${error.status}`,
            description: error.statusText || 'An unexpected error occurred.',
            icon: '❌',
            suggestions: [
              'Refresh the page',
              'Go back to the previous page',
              'Contact support'
            ]
          }
      }
    }

    return {
      title: 'Unexpected Error',
      description: 'An unexpected error occurred while loading this page.',
      icon: '💥',
      suggestions: [
        'Refresh the page',
        'Clear your browser cache',
        'Try again later',
        'Contact support if the problem persists'
      ]
    }
  }

  const errorInfo = getErrorInfo()

  const handleRefresh = () => {
    window.location.reload()
  }

  const handleGoBack = () => {
    window.history.back()
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <div className="text-6xl mb-4">{errorInfo.icon}</div>
          <CardTitle className="text-2xl">{errorInfo.title}</CardTitle>
          <CardDescription className="text-base">
            {errorInfo.description}
          </CardDescription>
          {error?.status && (
            <Badge variant="destructive" className="w-fit mx-auto mt-2">
              HTTP {error.status}
            </Badge>
          )}
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Error Details */}
          {(error?.message || error?.data) && (
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Error Details:</h4>
              <div className="bg-muted p-3 rounded-md">
                {error.message && (
                  <p className="text-sm text-destructive font-mono">
                    {error.message}
                  </p>
                )}
                {error.data && (
                  <pre className="text-xs text-muted-foreground mt-2 overflow-x-auto">
                    {typeof error.data === 'string' ? error.data : JSON.stringify(error.data, null, 2)}
                  </pre>
                )}
              </div>
            </div>
          )}

          {/* Suggestions */}
          <div className="space-y-3">
            <h4 className="font-semibold text-sm">What you can try:</h4>
            <ul className="space-y-2">
              {errorInfo.suggestions.map((suggestion, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="text-primary mt-0.5">•</span>
                  {suggestion}
                </li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button onClick={handleRefresh} className="flex-1">
              🔄 Refresh Page
            </Button>
            <Button onClick={handleGoBack} variant="outline" className="flex-1">
              ← Go Back
            </Button>
            <Button asChild variant="outline" className="flex-1">
              <Link to="/">🏠 Home</Link>
            </Button>
          </div>

          {/* Additional Help */}
          <div className="border-t pt-4 space-y-3">
            <h4 className="font-semibold text-sm">Need more help?</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Button asChild variant="ghost" size="sm" className="justify-start">
                <Link to="/contact">
                  📧 Contact Support
                </Link>
              </Button>
              <Button asChild variant="ghost" size="sm" className="justify-start">
                <Link to="/docs">
                  📚 Documentation
                </Link>
              </Button>
            </div>
          </div>

          {/* Development Info */}
          {process.env.NODE_ENV === 'development' && (
            <details className="border-t pt-4">
              <summary className="cursor-pointer text-sm font-medium text-muted-foreground">
                Development Information
              </summary>
              <div className="mt-2 p-3 bg-muted rounded-md">
                <pre className="text-xs overflow-x-auto">
                  {JSON.stringify(error, null, 2)}
                </pre>
              </div>
            </details>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
