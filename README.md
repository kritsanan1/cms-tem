
# ContentFlow - Content Planning Application

![ContentFlow Logo](https://via.placeholder.com/150x50/4f46e5/ffffff?text=ContentFlow)

> A comprehensive content planning and strategy application built for modern content teams

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-Available_on_Replit-blue)](https://replit.com/@username/contentflow)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6.3-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)

## 🎯 Project Overview

ContentFlow is a modern, full-stack web application designed to streamline content planning workflows for teams and individuals. It provides a comprehensive suite of tools for content ideation, calendar planning, strategic development, asset management, analytics, and team collaboration.

### ✨ Key Features

- **📊 Dashboard:** Centralized overview with quick actions and upcoming deadlines
- **📅 Calendar:** Visual content scheduling and planning interface
- **💡 Ideation:** Brainstorming tools with idea boards and topic clustering
- **🎯 Strategy:** Strategic content planning with goals and pillars management
- **📚 Library:** Digital asset management with hierarchical organization
- **📈 Analytics:** Performance metrics and content insights
- **👥 Collaboration:** Team coordination and activity tracking

### 🛠 Technology Stack

**Frontend:**
- React 18.3.1 with TypeScript
- Wouter for lightweight routing
- Tailwind CSS for styling
- React DnD for drag-and-drop functionality
- Radix UI components for accessibility
- Lucide React for icons

**Backend:**
- Node.js with Express 4.21.2
- TypeScript for type safety
- Drizzle ORM for database management
- PostgreSQL for data persistence
- Session-based authentication

**Development Tools:**
- Vite for fast development and building
- ESBuild for production bundling
- tsx for TypeScript execution
- Tailwind CSS for utility-first styling

## 🚀 Quick Start

### Prerequisites

- Node.js 20+ (Replit provides this automatically)
- PostgreSQL 16+ (available through Replit modules)

### One-Command Setup

```bash
# Clone and start the application
git clone <repository-url>
cd contentflow
npm install
npm run dev
```

The application will be available at `http://localhost:5000` (or your Replit URL).

## 🔧 Development Setup

### Environment Configuration

1. **Database Setup:**
   ```bash
   # Push database schema
   npm run db:push
   ```

2. **Environment Variables:**
   Create a `.env` file based on `.env.example`:
   ```env
   DATABASE_URL=postgresql://username:password@localhost:5432/contentflow
   SESSION_SECRET=your-secret-key-here
   NODE_ENV=development
   ```

### Available Scripts

| Script | Description | Usage |
|--------|-------------|-------|
| `dev` | Start development server | `npm run dev` |
| `build` | Build for production | `npm run build` |
| `start` | Start production server | `npm start` |
| `check` | Type check TypeScript | `npm run check` |
| `db:push` | Push database schema | `npm run db:push` |

### Development Workflow

1. **Branch Naming:** `[type]/[ticket-number]-[description]`
   - Example: `feature/123-add-calendar-view`
   - Types: `feature`, `bugfix`, `hotfix`, `refactor`

2. **Development Process:**
   ```bash
   # Start development server
   npm run dev
   
   # Type check (run before commits)
   npm run check
   
   # Push database changes
   npm run db:push
   ```

3. **File Organization:**
   - Components: Feature-based organization in `/client/src/components/`
   - Pages: Route components in `/client/src/pages/`
   - Server: API routes and middleware in `/server/`
   - Shared: Common types and schemas in `/shared/`

## 📁 Project Structure

```
ContentFlow/
├── client/          # React frontend application
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Route-level page components
│   │   └── App.tsx      # Main application component
├── server/          # Express backend API
│   ├── index.ts     # Server entry point
│   ├── routes.ts    # API route definitions
│   └── storage.ts   # Database interface
├── shared/          # Shared types and schemas
└── package.json     # Project dependencies
```

## 🚀 Deployment

### Replit Deployment

1. **Automatic Deployment:**
   - Push to main branch triggers automatic deployment
   - Application available at your Replit URL

2. **Manual Deployment:**
   ```bash
   # Build the application
   npm run build
   
   # Deploy using Replit's deployment system
   # (Use the Deploy button in Replit interface)
   ```

3. **Production Environment:**
   - Ensure all environment variables are set in Replit Secrets
   - Database URL should point to production PostgreSQL instance
   - `NODE_ENV=production` for optimized builds

### Environment Variables for Production

- `DATABASE_URL`: PostgreSQL connection string
- `SESSION_SECRET`: Secure session encryption key
- `NODE_ENV`: Set to `production`

## 🤝 Contributing

We welcome contributions! Please follow these guidelines:

### Code Style

- **TypeScript:** Strict mode enabled, no `any` types
- **Formatting:** Prettier with 2-space indentation
- **Naming:** 
  - Components: PascalCase (`ContentCard.tsx`)
  - Files: PascalCase for components, camelCase for utilities
  - Variables: camelCase

### Pull Request Process

1. **Create Feature Branch:**
   ```bash
   git checkout -b feature/123-your-feature-name
   ```

2. **Development:**
   - Write clean, typed TypeScript
   - Follow existing component patterns
   - Add types for all new interfaces

3. **Testing:**
   ```bash
   npm run check  # TypeScript validation
   npm run build  # Production build test
   ```

4. **Submit PR:**
   - Use the provided PR template
   - Include screenshots for UI changes
   - Link related issues

### Issue Reporting

- Use issue templates for bug reports and feature requests
- Include reproduction steps and environment details
- Label issues appropriately (`bug`, `enhancement`, `question`)

## 📝 Additional Documentation

- [Architecture Overview](./architecture.md)
- [API Documentation](./api-docs.md)
- [Component Library](./components.md)
- [Deployment Guide](./deployment.md)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation:** Check the `/docs` folder for detailed guides
- **Issues:** Use GitHub issues for bug reports and feature requests
- **Discussions:** Join our community discussions for questions and ideas

---

**Built with ❤️ for content creators and teams**
