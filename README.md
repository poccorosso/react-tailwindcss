# Hikari - Modern React Application

A comprehensive React application showcasing modern web development technologies and best practices.

## 🚀 Features

### Core Technologies
- **React 19+** - Latest React features with concurrent rendering
- **React Router v7** - Advanced routing with data loading and caching
- **TypeScript** - Full type safety and enhanced developer experience
- **Tailwind CSS 4** - Latest version with improved performance and new features
- **Radix UI** - Accessible, unstyled UI components
- **Vite** - Lightning fast build tool and development server

### State Management
- **Redux Toolkit (RTK)** - Modern Redux with simplified API
- **React Redux** - Official React bindings for Redux
- Centralized state management for theme, language, and UI state

### Internationalization (i18n)
- **React i18next** - Internationalization framework
- **Language Support**: English (🇺🇸) and Japanese (🇯🇵)
- Automatic language detection
- Persistent language preferences

### Theme System
- **Dark/Light Mode** - Complete theme switching
- **System Theme Detection** - Automatic theme based on OS preference
- **CSS Variables** - Dynamic theme switching with CSS custom properties
- **Persistent Theme** - Theme preferences saved to localStorage

### Advanced UI Components
- **Multi-Select Component** - Advanced selection with "+n" display for many options
- **TextField Component** - MUI-style text inputs with validation, icons, and helper text
- **Tabs Component** - Accessible tab navigation with Radix UI
- **Date Pickers** - Date and DateTime pickers with validation and formatting
- **Data Table** - AG Grid integration with sorting, filtering, pagination, and export
- **Generic Form System** - React Hook Form + Zod with reusable field components
- **Markdown Renderer** - GitHub Flavored Markdown with syntax highlighting
- **Code Editors** - Monaco Editor integration for SQL, CSS, JavaScript, TypeScript, JSON, and HTML
- **Rich Text Editor** - SunEditor integration for WYSIWYG content editing
- **Charts & Data Visualization** - Recharts integration with multiple chart types
- **Notification & Alert System** - RTK-based notifications and alerts with API error handling
- **Error Boundaries** - Comprehensive error handling and recovery
- **Loading States** - Comprehensive loading and error states

### Modular Architecture
- **Module-based Organization** - Each feature is a self-contained module
- **Dynamic Reducer Injection** - Modules can be loaded/unloaded dynamically
- **Type-safe Module Factory** - Automated CRUD operations with full TypeScript support
- **MSW Integration** - Modern API mocking with Mock Service Worker
- **React Hook Form + Zod** - Type-safe form handling with validation
- **Markdown Support** - GitHub Flavored Markdown with syntax highlighting
- **Comprehensive Testing** - Unit tests for all modules and components

### State Management
- **Redux Toolkit (RTK)** - Modern Redux with less boilerplate
- **RTK Query** - Powerful data fetching and caching
- **Modular Store** - Dynamic reducer registration system
- **Enhanced Hooks** - Module-specific hooks with notifications and error handling

### Performance Optimizations
- **Code Splitting** - Route-based lazy loading with React.lazy
- **Loadable Components** - Advanced code splitting with @loadable/component
- **Caching System** - Custom caching implementation for API calls
- **Preloading** - Route preloading on hover for better UX
- **Bundle Optimization** - Optimized chunk splitting for vendors

## 📁 Project Structure

```
src/
├── modules/                    # Feature modules (NEW!)
│   ├── base/                  # Base module utilities
│   │   ├── types.ts          # Common types and interfaces
│   │   └── createModule.ts   # Module factory function
│   ├── users/                # User management module
│   │   ├── index.ts          # Module entry point
│   │   ├── types.ts          # User-specific types
│   │   ├── hooks.ts          # Enhanced hooks
│   │   ├── components/       # Module components
│   │   └── __tests__/        # Module tests
│   └── products/             # Product management module (example)
├── components/
│   ├── charts/          # Chart components (Line, Bar, Pie, Area)
│   ├── layout/          # Layout components (Header, MainLayout)
│   └── ui/              # Reusable UI components
├── hooks/               # Custom React hooks
├── i18n/               # Internationalization setup and translations
│   └── locales/        # Translation files (en.json, ja.json)
├── mocks/              # Mock.js API simulation (NEW!)
├── pages/              # Page components
├── store/              # Redux store and slices
│   ├── store.ts        # Main store with dynamic injection (NEW!)
│   └── slices/         # Global slices (theme, language, ui)
├── styles/             # Global styles and CSS
├── types/              # TypeScript type definitions
└── utils/              # Utility functions and helpers
```

## 🎨 UI Components

### TextField Component (MUI-style)
- **Variants**: Default, small, large sizes
- **States**: Default, error, success with visual feedback
- **Features**: Start/end icons, helper text, character counting, multiline support
- **Validation**: Built-in error handling and validation states
- **Accessibility**: Proper ARIA labels and keyboard navigation

### Tabs Component
- **Radix UI Based**: Accessible and keyboard navigable
- **Customizable**: Easy styling with Tailwind classes
- **Responsive**: Works on all screen sizes

### Date & Time Pickers
- **Date Picker**: Single date selection with calendar popup
- **DateTime Picker**: Combined date and time selection
- **Features**: Min/max date validation, custom formatting, keyboard input support
- **Accessibility**: Full keyboard navigation and screen reader support

### Data Table (AG Grid)
- **Enterprise Features**: Sorting, filtering, pagination, column resizing
- **Export**: CSV export functionality
- **Selection**: Single/multiple row selection
- **Search**: Global search across all columns
- **Theming**: Dark/light mode support
- **Performance**: Handles large datasets efficiently

### Multi-Select Component
- Supports large option lists with "+n" display
- Search functionality
- Select all/none options
- Customizable appearance

### Code Editors
- **SQL Editor** - Database query editing with syntax highlighting
- **CSS Editor** - Style editing with validation
- **JavaScript/TypeScript** - Code editing with IntelliSense
- **JSON/HTML** - Configuration and markup editing
- **Rich Text Editor** - WYSIWYG editor with formatting tools
- Features: Syntax highlighting, auto-completion, formatting, error detection, rich text editing

### Notification & Alert System
- **Toast Notifications**: Auto-dismissing messages in top-right corner
- **Page Alerts**: Persistent alerts at top of page content
- **RTK Integration**: State management with Redux Toolkit
- **API Error Handling**: Automatic error message display
- **Types**: Success, error, warning, info with appropriate styling
- **Actions**: Optional action buttons for user interaction

### Charts & Visualization
- **Line Charts** - Time series and trend data
- **Bar Charts** - Category comparisons and metrics
- **Pie Charts** - Distribution and percentage data
- **Area Charts** - Cumulative data and stacked metrics
- Responsive design with dark/light theme support

## 🌐 Pages

1. **Home** - Landing page with feature overview
2. **Dashboard** - Analytics and metrics with cached data
3. **Products** - Product catalog with filtering
4. **Users** - User management interface
5. **Settings** - Application configuration
6. **About** - Project information and technologies
7. **Editors** - Code editor showcase with SQL, CSS, JS, and rich text editors
8. **Charts** - Data visualization examples with interactive charts
9. **Rich Text Demo** - Comprehensive SunEditor demonstration
10. **Components Demo** - Interactive showcase of all UI components
11. **Forms Demo** - Generic form system with React Hook Form and validation

## 🛠️ Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
npm install
```

### Development Server
```bash
npm run dev
```

### Tailwind CSS v4 Features
This project uses the latest Tailwind CSS v4 alpha with:
- Improved performance and smaller bundle sizes
- New CSS import syntax: `@import "tailwindcss"`
- Enhanced color system and design tokens
- Better dark mode support
- Optimized build process

### Build for Production
```bash
npm run build
```

### Type Checking
```bash
npm run type-check
```

### Linting
```bash
npm run lint
```

## 🎯 Key Features Demonstrated

### Performance
- Code splitting with React.lazy
- Route-based lazy loading
- Image lazy loading
- Data caching strategies
- Optimized bundle splitting

### User Experience
- Smooth page transitions
- Loading states and skeletons
- Error boundaries and fallbacks
- Responsive design
- Accessible components
- Multi-language support
- Dark/light theme switching

### Developer Experience
- TypeScript for type safety
- ESLint for code quality
- Hot module replacement
- Component composition patterns
- Modern React patterns
- Redux Toolkit for state management

### Architecture
- Component-based architecture
- Custom hooks for logic reuse
- Utility-first CSS approach
- Modular file organization
- Separation of concerns

## 🌟 Advanced Features

### Caching System
- Custom cache implementation with TTL
- Route-level data caching
- Cache invalidation strategies
- Performance optimization

### Theme System
- CSS custom properties
- System theme detection
- Persistent preferences
- Smooth transitions

### Internationalization
- Dynamic language switching
- Persistent language preferences
- Browser language detection
- Comprehensive translations

### State Management
- Redux Toolkit slices
- Typed hooks and selectors
- Middleware configuration
- DevTools integration

## 📱 Responsive Design

The application is fully responsive and works seamlessly across:
- Desktop computers
- Tablets
- Mobile devices
- Various screen sizes and orientations

## 🔧 Customization

The project is designed to be easily customizable:
- Theme colors via CSS variables
- Component styling with Tailwind classes
- Translation files for new languages
- Redux slices for additional state
- New chart types and visualizations

## 🚀 Quick Start Guide

### Prerequisites
- Node.js 18+ and npm/yarn/pnpm
- Modern browser with ES2020+ support

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd react-tailwindcss

# Install dependencies
npm install

# Start development server with Mock.js
npm run dev
```

### Explore the Features
1. **Users Module** - Visit `/users` to see the complete modular implementation
2. **Components Demo** - Visit `/components-demo` to see all UI components
3. **Forms Demo** - Visit `/forms-demo` to see React Hook Form integration
4. **Architecture Guide** - Read `ARCHITECTURE.md` for detailed module system

### Creating Your First Module
```typescript
// 1. Define types (src/modules/products/types.ts)
export interface Product extends BaseEntity {
  name: string
  price: number
  category: string
}

// 2. Create module (src/modules/products/index.ts)
const productsModule = createModule<Product>({
  name: 'products',
  endpoints: {
    baseUrl: '/api',
    list: '/products',
    detail: '/products',
    create: '/products',
    update: '/products',
    delete: '/products',
  },
})

// 3. Use in components
const {
  data,
  loading,
  create,
  update,
  delete: deleteProduct
} = useProductsModule()
```

### Available Scripts
- `npm run dev` - Start development server with Mock.js
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript compiler
- `npm run test` - Run unit tests

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
