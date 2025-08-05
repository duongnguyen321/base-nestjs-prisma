# Suggested Commands - Base NestJS Prisma

## Development Commands

### Package Management (Bun Preferred)
```bash
bun install                    # Install dependencies
bun add <package>              # Add new package
bun remove <package>           # Remove package
bun update                     # Update all packages
```

### Database Operations
```bash
bun prisma generate           # Generate Prisma client
bun prisma db push            # Push schema changes to database
bun prisma db pull            # Pull schema from database
bun prisma studio             # Open Prisma Studio GUI
bun prisma migrate dev        # Create and apply migration
bun prisma migrate reset      # Reset database and apply migrations
```

### Application Lifecycle
```bash
bun run dev                   # Start development server with watch mode
bun run start                 # Start production server
bun run build                 # Build application for production
PORT=3001 bun run dev        # Start with custom port
```

### Code Quality & Testing
```bash
bun run lint                  # Run ESLint with auto-fix
bun run format               # Format code with Prettier
bun run typecheck            # Run TypeScript compiler check (not available yet)
```

### API Documentation
```bash
# After starting the server
open http://localhost:3001/docs    # Open Swagger UI documentation
```

### System Utilities (macOS/Darwin)
```bash
ls -la                        # List files with details
find . -name "*.ts" -type f   # Find TypeScript files
grep -r "pattern" src/        # Search in source files
ps aux | grep node           # Find running Node processes
lsof -i :3001                # Check what's using port 3001
```

### Git Operations
```bash
git status                    # Check repository status
git add .                     # Stage all changes
git commit -m "message"       # Commit with message
git push origin main         # Push to main branch
git pull origin main         # Pull latest changes
```

### Environment & Configuration
```bash
cp .env.example .env         # Copy environment template
cat .env.example             # View environment variables
```

### Redis Operations (if using Redis)
```bash
redis-cli ping               # Test Redis connection
redis-cli flushall          # Clear all Redis data (development only)
```

### Process Management
```bash
kill -9 $(lsof -ti:3001)    # Kill process on port 3001
pkill -f "nest start"       # Kill NestJS processes
```

## Task Completion Commands

### After Code Changes
1. `bun run lint` - Check and fix linting issues
2. `bun run format` - Format code consistently
3. `bun prisma generate` - Regenerate Prisma client if schema changed
4. `bun run build` - Verify build success
5. Test manually at `http://localhost:3001/docs`

### Before Committing
1. `bun run lint` - Ensure code quality
2. `bun run format` - Consistent formatting
3. `git status` - Review changes
4. `git add .` - Stage changes
5. `git commit -m "descriptive message"` - Commit with clear message

### Database Schema Changes
1. Modify `prisma/schema.prisma`
2. `bun prisma generate` - Update Prisma client
3. `bun prisma db push` - Apply to development database
4. Test application functionality
5. Create migration: `bun prisma migrate dev --name descriptive-name`

## Environment-Specific Commands

### Development
```bash
NODE_ENV=development bun run dev
```

### Production Build
```bash
NODE_ENV=production bun run build
NODE_ENV=production bun run start
```

## Troubleshooting Commands

### Clear Cache/Reset
```bash
rm -rf node_modules bun.lockb  # Remove dependencies
bun install                     # Reinstall dependencies
bun prisma generate            # Regenerate Prisma client
```

### Debug Information
```bash
bun --version                  # Check Bun version
node --version                # Check Node version
bun prisma version           # Check Prisma version
```