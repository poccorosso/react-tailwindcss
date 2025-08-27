import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const technologies = [
  {
    name: 'React 19',
    description: 'The latest version of React with concurrent features, automatic batching, and improved performance.',
    version: '19.0.0',
    link: 'https://react.dev',
  },
  {
    name: 'React Router v7',
    description: 'Modern routing library with data loading, caching, and nested routing capabilities.',
    version: '7.0.0',
    link: 'https://reactrouter.com',
  },
  {
    name: 'Tailwind CSS 4',
    description: 'Utility-first CSS framework with improved performance and new features.',
    version: '4.0.0',
    link: 'https://tailwindcss.com',
  },
  {
    name: 'Radix UI',
    description: 'Low-level UI primitives with accessibility, customization, and developer experience in mind.',
    version: '1.1.0',
    link: 'https://radix-ui.com',
  },
  {
    name: 'TypeScript',
    description: 'Strongly typed programming language that builds on JavaScript.',
    version: '5.6.2',
    link: 'https://typescriptlang.org',
  },
  {
    name: 'Vite',
    description: 'Next generation frontend tooling with lightning fast HMR and optimized builds.',
    version: '6.0.1',
    link: 'https://vitejs.dev',
  },
]

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">About Hikari</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          A modern React application showcasing the latest web technologies and best practices
          for building performant, accessible, and maintainable user interfaces.
        </p>
      </div>

      <div className="grid gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Project Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Hikari is a demonstration project that combines cutting-edge web technologies to create
              a modern, performant, and accessible web application. The project showcases:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>React 19 with concurrent features and automatic batching</li>
              <li>React Router v7 with advanced routing and data loading</li>
              <li>Tailwind CSS 4 for utility-first styling</li>
              <li>Radix UI for accessible component primitives</li>
              <li>TypeScript for type safety and better developer experience</li>
              <li>Code splitting and lazy loading for optimal performance</li>
              <li>Caching strategies for improved user experience</li>
              <li>Modern build tools with Vite</li>
            </ul>
          </CardContent>
        </Card>

        <div>
          <h2 className="text-2xl font-bold tracking-tight mb-6">Technologies Used</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technologies.map((tech) => (
              <Card key={tech.name} className="card-hover">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{tech.name}</CardTitle>
                    <span className="text-sm text-muted-foreground bg-muted px-2 py-1 rounded">
                      v{tech.version}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4">
                    {tech.description}
                  </CardDescription>
                  <a
                    href={tech.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline text-sm"
                  >
                    Learn more →
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Features Demonstrated</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="font-semibold">Performance</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>Code splitting with React.lazy</li>
                  <li>Route-based lazy loading</li>
                  <li>Image lazy loading</li>
                  <li>Data caching strategies</li>
                  <li>Optimized bundle splitting</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold">User Experience</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>Smooth page transitions</li>
                  <li>Loading states and skeletons</li>
                  <li>Error boundaries and fallbacks</li>
                  <li>Responsive design</li>
                  <li>Accessible components</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold">Developer Experience</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>TypeScript for type safety</li>
                  <li>ESLint for code quality</li>
                  <li>Hot module replacement</li>
                  <li>Component composition patterns</li>
                  <li>Modern React patterns</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold">Architecture</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>Component-based architecture</li>
                  <li>Custom hooks for logic reuse</li>
                  <li>Utility-first CSS approach</li>
                  <li>Modular file organization</li>
                  <li>Separation of concerns</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
