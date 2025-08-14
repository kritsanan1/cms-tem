# ContentFlow - Content Planning Application

## Project Overview
ContentFlow is a comprehensive content planning and strategy application built with React, TypeScript, and modern web technologies. The application provides tools for content ideation, calendar planning, strategic content development, asset management, analytics, and team collaboration.

## Architecture

### Frontend (Client)
- **Framework**: React 18 with TypeScript
- **Routing**: wouter (migrated from react-router-dom for Replit compatibility)
- **Styling**: Tailwind CSS with custom design system
- **State Management**: React hooks and context
- **Drag & Drop**: react-dnd with HTML5 backend
- **Icons**: Lucide React

### Backend (Server)
- **Runtime**: Node.js with Express
- **Development**: tsx for TypeScript execution
- **API**: RESTful API structure (routes not yet implemented)
- **Storage**: In-memory storage interface (MemStorage)

### Key Components Structure
```
client/src/
├── pages/           # Main application pages
│   ├── Dashboard.tsx
│   ├── Calendar.tsx
│   ├── Ideation.tsx
│   ├── Strategy.tsx
│   ├── Library.tsx
│   ├── Analytics.tsx
│   └── Collaboration.tsx
├── components/      # Reusable UI components
│   ├── Navigation.tsx
│   ├── dashboard/   # Dashboard-specific components
│   ├── calendar/    # Calendar-specific components
│   ├── ideation/    # Ideation-specific components
│   ├── strategy/    # Strategy-specific components
│   ├── library/     # Library-specific components
│   ├── analytics/   # Analytics-specific components
│   └── collaboration/ # Collaboration-specific components
```

## Recent Changes
- **2024**: Migrated from Bolt to Replit environment
- **Migration**: Converted from react-router-dom to wouter routing
- **Dependencies**: Installed missing packages (react-dnd, react-dnd-html5-backend, etc.)
- **Components**: Created stub components for all imported modules to ensure application runs

## User Preferences
- Modern, clean design with sage green primary color
- Responsive design for mobile and desktop
- Focus on content planning workflow
- Professional UI suitable for content teams

## Development Status
- ✅ Basic project structure established
- ✅ Routing migrated to wouter
- ✅ All component dependencies resolved
- ✅ Application successfully running in Replit
- 🔄 Components contain placeholder content (ready for feature development)
- ❌ API routes not yet implemented
- ❌ Database schema not yet defined for actual data persistence

## Next Steps
- Implement actual component functionality
- Define data schemas for content, ideas, calendar events
- Create API endpoints for data persistence
- Add form handling and state management
- Implement authentication if needed