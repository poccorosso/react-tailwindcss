# Troubleshooting Guide

This guide helps resolve common issues with the Hikari project.

## 🔧 Fixed Issues

### Tailwind CSS v4 Problems
**Issue**: PostCSS errors and CSS not loading
**Solution**: Reverted to stable Tailwind CSS v3.4.14

### SunEditor Errors
**Issue**: `TypeError: Cannot read properties of undefined (reading 'toLowerCase')`
**Solution**: 
- Simplified button configuration
- Removed problematic plugins
- Added error boundaries and fallbacks

## 🚨 Error Handling System

### Error Boundaries
- **Global Error Boundary**: Wraps the entire app
- **Component Error Boundaries**: Protect individual components
- **Safe Components**: Rich text editors with fallbacks

### Error Pages
- **Route Error Page**: Handles routing errors (404, 500, etc.)
- **Component Error Fallbacks**: Graceful degradation
- **Development Mode**: Detailed error information

## 🛠️ Common Issues & Solutions

### 1. CSS Not Loading
**Symptoms**: No styling, plain HTML appearance
**Solutions**:
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Check Tailwind configuration
npm run dev
```

### 2. Rich Text Editor Crashes
**Symptoms**: `toLowerCase` errors, editor not rendering
**Solutions**:
- Uses `SafeRichTextEditor` components
- Automatic fallback to textarea
- Error boundaries prevent app crashes

### 3. Import/Module Errors
**Symptoms**: Module not found, import errors
**Solutions**:
```bash
# Check if all dependencies are installed
npm install

# Verify TypeScript paths
npm run type-check
```

### 4. Build Errors
**Symptoms**: Build fails, compilation errors
**Solutions**:
```bash
# Clean build
rm -rf dist
npm run build

# Check for TypeScript errors
npm run type-check
```

## 📋 Verification Checklist

After fixing issues, verify:

- [ ] `npm run dev` starts without errors
- [ ] All pages load correctly
- [ ] Tailwind CSS styles are applied
- [ ] Rich text editors work (or show fallback)
- [ ] Theme switching works
- [ ] Language switching works
- [ ] Charts render properly
- [ ] Code editors function correctly

## 🔍 Debugging Steps

### 1. Check Browser Console
Look for JavaScript errors and warnings

### 2. Check Network Tab
Verify all assets are loading correctly

### 3. Check Development Server
Look for compilation errors in terminal

### 4. Test Error Boundaries
Intentionally cause errors to test fallbacks

## 🆘 Emergency Fallbacks

### If Rich Text Editor Fails
The app automatically falls back to:
1. Simple textarea input
2. Basic HTML editing
3. Plain text mode

### If Styling Breaks
1. Check `src/styles/globals.css`
2. Verify Tailwind imports
3. Clear browser cache
4. Restart development server

### If App Won't Start
```bash
# Nuclear option - fresh install
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## 📞 Getting Help

### Development Mode Features
- Detailed error messages
- Stack traces
- Component error boundaries
- Console logging

### Error Information
All errors are logged to:
- Browser console
- Error boundary components
- Development overlays

### Reporting Issues
When reporting issues, include:
- Error messages
- Browser console output
- Steps to reproduce
- Environment details

## 🔄 Recovery Commands

```bash
# Reset everything
npm run clean  # if available
rm -rf node_modules package-lock.json dist
npm install

# Verify installation
npm run type-check
npm run lint
npm run dev
```

## ✅ Current Stable Configuration

- **Tailwind CSS**: v3.4.14 (stable)
- **SunEditor**: v2.47.0 with safe wrappers
- **Error Boundaries**: Comprehensive coverage
- **Fallback Systems**: Textarea fallbacks for editors
- **TypeScript**: Full type checking enabled
