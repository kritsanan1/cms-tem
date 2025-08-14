
# Scripts Documentation

## Available NPM Scripts

| Script Name | Purpose | Parameters | Usage Example | Common Issues & Solutions |
|-------------|---------|------------|---------------|---------------------------|
| `dev` | Start development server with hot reload | None | `npm run dev` | **Issue:** Port 5000 already in use<br>**Solution:** Kill existing process or change port in server/index.ts |
| `build` | Build application for production | None | `npm run build` | **Issue:** TypeScript errors during build<br>**Solution:** Run `npm run check` first to identify type issues |
| `start` | Start production server | None | `npm start` | **Issue:** Missing build files<br>**Solution:** Run `npm run build` before starting production server |
| `check` | Type check TypeScript without compilation | None | `npm run check` | **Issue:** Type errors in shared modules<br>**Solution:** Check shared/schema.ts for type mismatches |
| `db:push` | Push database schema changes to PostgreSQL | None | `npm run db:push` | **Issue:** Database connection failed<br>**Solution:** Verify DATABASE_URL in environment variables |

## Script Details

### Development Scripts

#### `npm run dev`
**Purpose:** Starts the development server with TypeScript compilation and hot reload capabilities.

**Environment:** `NODE_ENV=development`

**Process:**
1. Compiles TypeScript files with tsx
2. Starts Express server on port 5000
3. Enables Vite development middleware
4. Watches for file changes and auto-reloads

**Expected Output:**
```bash
> rest-express@1.0.0 dev
> NODE_ENV=development tsx server/index.ts

7:42:21 PM [express] serving on port 5000
```

**Troubleshooting:**
- **Port in use:** Another process is using port 5000
  ```bash
  # Find and kill the process
  lsof -ti:5000 | xargs kill -9
  ```
- **TypeScript errors:** Check for syntax errors in .ts/.tsx files
- **Module not found:** Run `npm install` to ensure dependencies are installed

### Build Scripts

#### `npm run build`
**Purpose:** Creates optimized production build with separate client and server bundles.

**Process:**
1. Runs `vite build` for client-side React application
2. Runs `esbuild` for server-side Node.js bundle
3. Outputs to `/dist` directory

**Output Structure:**
```
dist/
├── public/     # Client build (React app)
└── index.js    # Server bundle
```

**Troubleshooting:**
- **Build fails with type errors:** Run `npm run check` first
- **Missing dependencies:** Ensure all imports are properly installed
- **Memory issues:** Increase Node.js memory limit if needed

#### `npm start`
**Purpose:** Starts the production server using the built application.

**Requirements:** Must run `npm run build` first

**Environment:** `NODE_ENV=production`

**Expected Behavior:**
- Serves static files from `/dist/public`
- Runs optimized server bundle
- No file watching or hot reload

### Database Scripts

#### `npm run db:push`
**Purpose:** Synchronizes database schema with Drizzle ORM definitions.

**Requirements:**
- PostgreSQL database available
- `DATABASE_URL` environment variable set
- Valid schema definitions in `shared/schema.ts`

**Process:**
1. Reads schema from `shared/schema.ts`
2. Generates SQL migrations
3. Applies changes to connected database

**Troubleshooting:**
- **Connection refused:** Check PostgreSQL service status
- **Authentication failed:** Verify DATABASE_URL credentials
- **Schema conflicts:** Review schema changes for breaking modifications

### Utility Scripts

#### `npm run check`
**Purpose:** Performs TypeScript type checking without compilation.

**Benefits:**
- Fast type validation
- Identifies type errors before build
- Useful in CI/CD pipelines

**Common Errors:**
- **Import path errors:** Check relative import paths
- **Missing type definitions:** Install `@types/` packages for libraries
- **Type mismatches:** Review type assertions and interfaces

## Development Workflow Scripts

### Complete Development Setup
```bash
# Initial setup
npm install
npm run db:push
npm run dev
```

### Pre-deployment Checklist
```bash
# Validate code quality
npm run check
npm run build
npm start  # Test production build locally
```

### Database Management
```bash
# Reset and rebuild database
npm run db:push  # Apply schema changes
```

## Environment-Specific Considerations

### Development Environment
- Uses `tsx` for TypeScript execution
- Enables Vite development middleware
- Hot reload for both client and server code
- Source maps enabled for debugging

### Production Environment
- Uses compiled JavaScript bundles
- Static file serving optimized
- No development dependencies loaded
- Environment variables must be set in deployment environment

## Performance Optimization

### Build Performance
- **Incremental builds:** Vite caches unchanged files
- **Parallel processing:** Client and server build separately
- **Tree shaking:** Unused code eliminated in production

### Development Performance
- **Fast refresh:** React components update without losing state
- **TypeScript incremental compilation:** Only changed files recompiled
- **Memory management:** tsx handles TypeScript compilation efficiently

## Debugging Scripts

### Debug Development Server
```bash
# Enable verbose logging
DEBUG=express:* npm run dev
```

### Debug Build Process
```bash
# Verbose Vite build output
npm run build -- --mode development
```

### Debug TypeScript Issues
```bash
# Detailed type checking
npx tsc --noEmit --incremental false
```
