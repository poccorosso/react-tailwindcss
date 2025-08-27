# Tailwind CSS v4 Setup Guide

This project has been upgraded to use Tailwind CSS v4 with the new PostCSS plugin architecture.

## Installation Steps

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **If you encounter PostCSS errors**, make sure you have the correct packages:
   ```bash
   npm install @tailwindcss/postcss@^4.1.12 --save-dev
   ```

## Configuration Changes

### PostCSS Configuration (`postcss.config.js`)
```javascript
export default {
  plugins: {
    '@tailwindcss/postcss': {},
    autoprefixer: {},
  },
}
```

### CSS Import (`src/styles/globals.css`)
```css
@import "tailwindcss";
```

### Tailwind Config (`tailwind.config.ts`)
- Updated to use JSDoc type annotation instead of TypeScript import
- Maintains all existing theme customizations
- Compatible with v4 architecture

## Key Changes in v4

1. **Separate PostCSS Plugin**: The PostCSS plugin is now in `@tailwindcss/postcss`
2. **Improved Performance**: Faster builds and smaller bundle sizes
3. **New Import Syntax**: Simplified CSS import
4. **Better Tree Shaking**: More efficient unused CSS removal

## Troubleshooting

If you see errors like:
```
It looks like you're trying to use `tailwindcss` directly as a PostCSS plugin
```

Make sure:
1. You have `@tailwindcss/postcss` installed
2. Your `postcss.config.js` uses `@tailwindcss/postcss` instead of `tailwindcss`
3. Your CSS file uses `@import "tailwindcss"`

## Verification

After setup, you should be able to:
1. Run `npm run dev` without PostCSS errors
2. See Tailwind classes working in the browser
3. Use all existing custom theme variables and animations

## Fallback

If you encounter persistent issues, you can temporarily revert to Tailwind CSS v3:
```bash
npm install tailwindcss@^3.4.14 --save-dev
npm uninstall @tailwindcss/postcss
```

Then update `postcss.config.js` to:
```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```
