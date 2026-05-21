# Frontend API Integration

This directory contains the complete API integration layer for the portfolio frontend. It allows the application to consume dynamic content from the backend CMS instead of using hardcoded data.

## 🚀 Features

- **Centralized API Client**: Configured Axios instance with error handling
- **Service Modules**: Organized API functions for every resource
- **Custom Hooks**: Reusable hooks for data fetching (`usePortfolio`, `useBlog`, etc.)
- **Global State**: `SiteContext` for caching site-wide settings
- **Loading States**: Skeleton components for better UX
- **Error Handling**: Graceful error boundaries and fallback UI

## 📁 Structure

```
src/
├── api/
│   ├── client.js        # Axios instance configuration
│   └── index.js         # All API service functions
├── context/
│   └── SiteContext.jsx  # Global site data provider
├── hooks/
│   ├── useSiteData.js   # Hook for global settings
│   ├── usePortfolio.js  # Hook for portfolio projects
│   └── useBlog.js       # Hook for blog posts
├── components/
│   ├── Loading/         # Skeleton components
│   ├── Sections/        # API-integrated sections
│   └── ErrorBoundary.jsx
```

## 🛠️ Usage Guide

### 1. Setup Provider

Wrap your application with `SiteProvider` in `App.js` or `index.js`:

```jsx
import { SiteProvider } from './context/SiteContext';

function App() {
  return (
    <SiteProvider>
      <YourApp />
    </SiteProvider>
  );
}
```

### 2. Using Global Data

Access site settings, social links, etc., anywhere:

```jsx
import { useSiteData } from './hooks/useSiteData';

const Footer = () => {
  const { settings, socialLinks, loading } = useSiteData();
  
  if (loading) return null;
  
  return (
    <footer>
      <p>{settings.copyright_text}</p>
      {socialLinks.map(link => (
        <a key={link.id} href={link.url}>{link.platform}</a>
      ))}
    </footer>
  );
};
```

### 3. Fetching Content

Use specific hooks for content sections:

```jsx
import { usePortfolio } from './hooks/usePortfolio';

const Projects = () => {
  const { projects, loading, error } = usePortfolio();
  
  if (loading) return <Skeleton />;
  if (error) return <ErrorDisplay />;
  
  return (
    <div>
      {projects.map(p => <ProjectCard key={p.id} project={p} />)}
    </div>
  );
};
```

## ⚙️ Configuration

Create a `.env` file in the root:

```env
VITE_API_URL=http://localhost:5000/api
```
