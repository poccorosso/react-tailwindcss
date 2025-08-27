import * as React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { LanguageToggle } from '@/components/ui/language-toggle'
import { cn } from '@/utils/cn'

const components: { title: string; href: string; description: string }[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    description: 'A comprehensive dashboard with charts and analytics.',
  },
  {
    title: 'Products',
    href: '/products',
    description: 'Browse and manage products with advanced filtering.',
  },
  {
    title: 'Users',
    href: '/users',
    description: 'User management and profile pages.',
  },
  {
    title: 'Settings',
    href: '/settings',
    description: 'Application settings and configuration.',
  },
]

export function Header() {
  const { t } = useTranslation()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 hidden md:flex">
          <Link to="/" className="mr-6 flex items-center space-x-2">
            <div className="h-6 w-6 bg-primary rounded" />
            <span className="hidden font-bold sm:inline-block">Hikari</span>
          </Link>
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid gap-3 p-6 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                    <li className="row-span-3">
                      <NavigationMenuLink asChild>
                        <Link
                          className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                          to="/"
                        >
                          <div className="h-6 w-6 bg-primary rounded mb-2" />
                          <div className="mb-2 mt-4 text-lg font-medium">
                            Hikari
                          </div>
                          <p className="text-sm leading-tight text-muted-foreground">
                            A modern React application built with the latest technologies.
                          </p>
                        </Link>
                      </NavigationMenuLink>
                    </li>
                    <ListItem href="/about" title="About">
                      Learn more about this project and its features.
                    </ListItem>
                    <ListItem href="/contact" title="Contact">
                      Get in touch with the development team.
                    </ListItem>
                    <ListItem href="/blog" title="Blog">
                      Read the latest updates and tutorials.
                    </ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Components</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    {components.map((component) => (
                      <ListItem
                        key={component.title}
                        title={component.title}
                        href={component.href}
                      >
                        {component.description}
                      </ListItem>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/docs" className={navigationMenuTriggerStyle()}>
                  {t('navigation.docs')}
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/editors" className={navigationMenuTriggerStyle()}>
                  Editors
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/charts" className={navigationMenuTriggerStyle()}>
                  Charts
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/rich-text-demo" className={navigationMenuTriggerStyle()}>
                  Rich Text
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/components-demo" className={navigationMenuTriggerStyle()}>
                  Components
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/forms-demo" className={navigationMenuTriggerStyle()}>
                  Forms
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            <Button variant="outline" className="inline-flex items-center">
              {t('common.search')}...
            </Button>
          </div>
          <nav className="flex items-center space-x-2">
            <LanguageToggle />
            <ThemeToggle />
            <Button variant="ghost" size="sm">
              GitHub
            </Button>
          </nav>
        </div>
      </div>
    </header>
  )
}

const ListItem = React.forwardRef<
  React.ElementRef<'a'>,
  React.ComponentPropsWithoutRef<'a'> & { title: string; href: string }
>(({ className, title, children, href, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          ref={ref}
          to={href}
          className={cn(
            'block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  )
})
ListItem.displayName = 'ListItem'
