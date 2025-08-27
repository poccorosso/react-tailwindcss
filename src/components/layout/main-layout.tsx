import { Outlet } from 'react-router-dom'
import { Header } from './header'
import { NotificationContainer } from '@/components/ui/notifications'
import { AlertContainer } from '@/components/ui/alert-system'

export function MainLayout() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <AlertContainer />
        <div className="page-transition">
          <Outlet />
        </div>
      </main>
      <NotificationContainer />
      <footer className="border-t bg-background">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center space-x-2">
              <div className="h-4 w-4 bg-primary rounded" />
              <span className="text-sm text-muted-foreground">
                © 2024 Hikari. Built with React 19 + React Router v7 + Tailwind CSS 4.
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <a
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Privacy
              </a>
              <a
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Terms
              </a>
              <a
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Support
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
