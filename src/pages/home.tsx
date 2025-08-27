import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const features = [
  {
    title: 'React 19',
    description: 'Built with the latest React features including concurrent rendering and automatic batching.',
    icon: '⚛️',
  },
  {
    title: 'React Router v7',
    description: 'Advanced routing with data loading, caching, and optimistic updates.',
    icon: '🛣️',
  },
  {
    title: 'Tailwind CSS 4',
    description: 'Modern utility-first CSS framework with improved performance.',
    icon: '🎨',
  },
  {
    title: 'Radix UI',
    description: 'Accessible, unstyled UI components for building design systems.',
    icon: '🧩',
  },
  {
    title: 'TypeScript',
    description: 'Full type safety and enhanced developer experience.',
    icon: '📝',
  },
  {
    title: 'Code Splitting',
    description: 'Lazy loading and loadable components for optimal performance.',
    icon: '⚡',
  },
]

export default function HomePage() {
  const { t } = useTranslation()

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center space-y-6">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            {t('home.title')}{' '}
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Hikari
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('home.subtitle')}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg">
            <Link to="/dashboard">{t('home.getStarted')}</Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link to="/docs">{t('home.documentation')}</Link>
          </Button>
        </div>
      </section>

      {/* Features Grid */}
      <section className="space-y-8">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold tracking-tight">{t('home.featuresTitle')}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t('home.featuresSubtitle')}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Card key={feature.title} className="card-hover">
              <CardHeader>
                <div className="text-4xl mb-2">{feature.icon}</div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-muted/50 rounded-lg p-8 text-center space-y-4">
        <h3 className="text-2xl font-bold">Ready to explore?</h3>
        <p className="text-muted-foreground">
          Check out the different pages to see lazy loading, caching, and routing in action.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Button variant="outline" asChild>
            <Link to="/dashboard">Dashboard</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/products">Products</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/users">Users</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/settings">Settings</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
