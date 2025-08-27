import { lazy, Suspense, ComponentType } from 'react'
import loadable from '@loadable/component'
import { PageLoading } from '@/components/ui/loading'

// React.lazy wrapper with custom loading component
export function createLazyComponent<T extends ComponentType<any>>(
  importFunc: () => Promise<{ default: T }>,
  fallback?: React.ComponentType
) {
  const LazyComponent = lazy(importFunc)
  
  return function LazyWrapper(props: React.ComponentProps<T>) {
    return (
      <Suspense fallback={fallback ? <fallback /> : <PageLoading />}>
        <LazyComponent {...props} />
      </Suspense>
    )
  }
}

// Loadable component wrapper with custom loading
export function createLoadableComponent<T extends ComponentType<any>>(
  importFunc: () => Promise<{ default: T }>,
  options?: {
    fallback?: React.ComponentType
    ssr?: boolean
  }
) {
  return loadable(importFunc, {
    fallback: options?.fallback ? <options.fallback /> : <PageLoading />,
    ssr: options?.ssr ?? true,
  })
}

// Higher-order component for route-level code splitting
export function withLazyLoading<T extends ComponentType<any>>(
  importFunc: () => Promise<{ default: T }>,
  displayName?: string
) {
  const LazyComponent = createLazyComponent(importFunc)
  LazyComponent.displayName = displayName || 'LazyComponent'
  return LazyComponent
}

// Preload function for better UX
export function preloadComponent(importFunc: () => Promise<any>) {
  const componentImport = importFunc()
  return componentImport
}

// Route-based lazy loading with preloading on hover
export function createPreloadableRoute<T extends ComponentType<any>>(
  importFunc: () => Promise<{ default: T }>
) {
  let componentPromise: Promise<{ default: T }> | null = null
  
  const preload = () => {
    if (!componentPromise) {
      componentPromise = importFunc()
    }
    return componentPromise
  }
  
  const LazyComponent = lazy(() => {
    if (componentPromise) {
      return componentPromise
    }
    return preload()
  })
  
  const PreloadableComponent = function(props: React.ComponentProps<T>) {
    return (
      <Suspense fallback={<PageLoading />}>
        <LazyComponent {...props} />
      </Suspense>
    )
  }
  
  PreloadableComponent.preload = preload
  
  return PreloadableComponent
}
