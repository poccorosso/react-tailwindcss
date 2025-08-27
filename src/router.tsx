import { createBrowserRouter } from 'react-router-dom'
import { MainLayout } from '@/components/layout/main-layout'
import { createPreloadableRoute } from '@/utils/loadable'

// Create preloadable routes for better performance
const HomePage = createPreloadableRoute(() => import('@/pages/home'))
const DashboardPage = createPreloadableRoute(() => import('@/pages/dashboard'))
const ProductsPage = createPreloadableRoute(() => import('@/pages/products'))
const UsersPage = createPreloadableRoute(() => import('@/pages/users'))
const SettingsPage = createPreloadableRoute(() => import('@/pages/settings'))
const AboutPage = createPreloadableRoute(() => import('@/pages/about'))
const EditorsPage = createPreloadableRoute(() => import('@/pages/editors'))
const ChartsPage = createPreloadableRoute(() => import('@/pages/charts'))
const RichTextDemoPage = createPreloadableRoute(() => import('@/pages/rich-text-demo'))
const ComponentsDemoPage = createPreloadableRoute(() => import('@/pages/components-demo'))
const FormsDemoPage = createPreloadableRoute(() => import('@/pages/forms-demo'))
const ErrorPage = createPreloadableRoute(() => import('@/pages/error'))
const NotFoundPage = createPreloadableRoute(() => import('@/pages/not-found'))

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'dashboard',
        element: <DashboardPage />,
      },
      {
        path: 'products',
        element: <ProductsPage />,
      },
      {
        path: 'users',
        element: <UsersPage />,
      },
      {
        path: 'settings',
        element: <SettingsPage />,
      },
      {
        path: 'about',
        element: <AboutPage />,
      },
      {
        path: 'editors',
        element: <EditorsPage />,
      },
      {
        path: 'charts',
        element: <ChartsPage />,
      },
      {
        path: 'rich-text-demo',
        element: <RichTextDemoPage />,
      },
      {
        path: 'components-demo',
        element: <ComponentsDemoPage />,
      },
      {
        path: 'forms-demo',
        element: <FormsDemoPage />,
      },
      {
        path: 'contact',
        element: <AboutPage />, // Reuse About page for now
      },
      {
        path: 'blog',
        element: <AboutPage />, // Reuse About page for now
      },
      {
        path: 'docs',
        element: <AboutPage />, // Reuse About page for now
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
])

// Preload routes on hover for better UX
export const preloadRoutes = {
  home: HomePage.preload,
  dashboard: DashboardPage.preload,
  products: ProductsPage.preload,
  users: UsersPage.preload,
  settings: SettingsPage.preload,
  about: AboutPage.preload,
  editors: EditorsPage.preload,
  charts: ChartsPage.preload,
  richTextDemo: RichTextDemoPage.preload,
  componentsDemo: ComponentsDemoPage.preload,
  formsDemo: FormsDemoPage.preload,
}
