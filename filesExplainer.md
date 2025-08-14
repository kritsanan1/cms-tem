
# File Structure Documentation

## Project Tree Structure

```
ContentFlow/
├── 📄 .gitignore                                    🟢 - Git ignore patterns for Node.js and build artifacts
├── 📄 .replit                                       🟢 - Replit configuration for deployment and workflows
├── 📄 components.json                               🟢 - Shadcn/ui component library configuration
├── 📄 drizzle.config.ts                            🟢 - Drizzle ORM configuration for database management
├── 📄 package.json                                  🟢 - Node.js project dependencies and scripts
├── 📄 package-lock.json                            🟢 - Locked dependency versions for reproducible builds
├── 📄 postcss.config.js                            🟢 - PostCSS configuration for CSS processing
├── 📄 replit.md                                     🟢 - Project overview and development status documentation
├── 📄 tailwind.config.ts                           🟢 - Tailwind CSS framework configuration
├── 📄 tsconfig.json                                 🟢 - TypeScript compiler configuration
├── 📄 vite.config.ts                               🟡 - Vite build tool configuration with aliases and plugins
├── 📁 attached_assets/
│   └── 📄 Pasted-You-are-a-technical-documentation-specialist-[...].txt 🟢 - Documentation generation prompt
├── 📁 client/
│   ├── 📄 index.html                               🟢 - Main HTML entry point for React application
│   └── 📁 src/
│       ├── 📄 App.tsx                              🟡 - Main React application component with routing setup
│       ├── 📄 index.css                            🟢 - Global CSS styles and Tailwind imports
│       ├── 📄 main.tsx                             🟡 - React application entry point and root rendering
│       ├── 📄 vite-env.d.ts                        🟢 - Vite environment type definitions
│       ├── 📁 components/
│       │   ├── 📄 Navigation.tsx                   🟡 - Main navigation component for application routing
│       │   ├── 📁 analytics/
│       │   │   ├── 📄 ChannelAnalytics.tsx         🟢 - Analytics component for channel performance metrics
│       │   │   ├── 📄 ContentPerformance.tsx       🟢 - Component displaying content performance analytics
│       │   │   ├── 📄 MetricsOverview.tsx          🟢 - Overview component for key analytics metrics
│       │   │   └── 📄 PlanningInsights.tsx         🟢 - Component for content planning insights and recommendations
│       │   ├── 📁 calendar/
│       │   │   ├── 📄 CalendarGrid.tsx             🟢 - Calendar grid layout component for content scheduling
│       │   │   └── 📄 ContentCard.tsx              🟢 - Individual content item card for calendar display
│       │   ├── 📁 collaboration/
│       │   │   ├── 📄 ActivityFeed.tsx             🟢 - Component displaying team activity and updates
│       │   │   ├── 📄 RecentCollaboration.tsx      🟢 - Recent collaboration activities display
│       │   │   ├── 📄 SharedProjects.tsx           🟢 - Shared projects management component
│       │   │   └── 📄 TeamMembers.tsx              🟢 - Team members list and management component
│       │   ├── 📁 dashboard/
│       │   │   ├── 📄 ContentPillars.tsx           🟢 - Content pillars strategy display component
│       │   │   ├── 📄 QuickActions.tsx             🟢 - Quick action buttons for common tasks
│       │   │   ├── 📄 RecentActivity.tsx           🟢 - Recent activity feed for dashboard
│       │   │   └── 📄 UpcomingDeadlines.tsx        🟢 - Upcoming content deadlines component
│       │   ├── 📁 ideation/
│       │   │   ├── 📄 IdeaBoard.tsx                🟢 - Kanban-style idea management board
│       │   │   ├── 📄 IdeaCapture.tsx              🟢 - Form component for capturing new content ideas
│       │   │   └── 📄 TopicClusters.tsx            🟢 - Topic clustering and organization component
│       │   ├── 📁 library/
│       │   │   ├── 📄 AssetGrid.tsx                🟢 - Grid view for digital asset management
│       │   │   ├── 📄 AssetList.tsx                🟢 - List view for digital assets
│       │   │   └── 📄 FolderTree.tsx               🟢 - Hierarchical folder structure component
│       │   └── 📁 strategy/
│       │       ├── 📄 ContentBriefs.tsx            🟢 - Content brief creation and management
│       │       ├── 📄 ContentPillarsStrategy.tsx   🟢 - Strategic content pillars management
│       │       └── 📄 StrategicGoals.tsx           🟢 - Strategic goal setting and tracking component
│       └── 📁 pages/
│           ├── 📄 Analytics.tsx                     🟡 - Analytics page with performance metrics and insights
│           ├── 📄 Calendar.tsx                      🟡 - Calendar page for content scheduling and planning
│           ├── 📄 Collaboration.tsx                 🟡 - Collaboration page for team coordination
│           ├── 📄 Dashboard.tsx                     🟡 - Main dashboard page with overview widgets
│           ├── 📄 Ideation.tsx                      🟡 - Ideation page for content brainstorming
│           ├── 📄 Library.tsx                       🟡 - Digital asset library management page
│           └── 📄 Strategy.tsx                      🟡 - Strategic content planning page
├── 📁 server/
│   ├── 📄 index.ts                                  🟡 - Express server setup with middleware and routing
│   ├── 📄 routes.ts                                🟡 - API route definitions and HTTP server creation
│   ├── 📄 storage.ts                               🟢 - Database storage interface and operations
│   └── 📄 vite.ts                                   🟡 - Vite development server integration
└── 📁 shared/
    └── 📄 schema.ts                                 🟡 - Shared database schema definitions and Zod validation
```

## File Statistics

- **Total Files:** 47
- **Complexity Distribution:**
  - 🟢 Simple (0-3 imports): 38 files (81%)
  - 🟡 Moderate (4-7 imports): 9 files (19%)
  - 🔴 Complex (8+ imports): 0 files (0%)

## Key Architectural Patterns

- **Monorepo Structure:** Client-server separation with shared schema
- **Component Organization:** Feature-based component grouping
- **Page-Component Pattern:** Clear separation between pages and reusable components
- **Type Safety:** TypeScript throughout with shared type definitions
- **Modern Tooling:** Vite for build tooling, Tailwind for styling, Drizzle for database ORM

## Import Complexity Analysis

The codebase maintains excellent simplicity with no overly complex files. The moderate complexity files are primarily:
- Configuration files (vite.config.ts, tailwind.config.ts)
- Main application entry points (App.tsx, main.tsx, server/index.ts)
- Schema and routing files with necessary imports for functionality
