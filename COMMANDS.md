# Complete Commands Reference

## Initial Setup Commands

```bash
# Navigate to project directory
cd fitness-coach-app

# Install all dependencies
npm install

# Create environment file
cp .env.example .env.local

# Edit environment file (add your API keys)
nano .env.local
# or
code .env.local

# Start development server
npm run dev
```

## Development Commands

```bash
# Start development server (default port 3000)
npm run dev

# Start on custom port
npm run dev -- -p 3001

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint

# Fix linting issues
npm run lint -- --fix
```

## Package Manager Alternatives

### Using Yarn
```bash
yarn install          # Install dependencies
yarn dev             # Start dev server
yarn build           # Build for production
yarn start           # Start production server
yarn lint            # Run linter
```

### Using pnpm
```bash
pnpm install         # Install dependencies
pnpm dev            # Start dev server
pnpm build          # Build for production
pnpm start          # Start production server
pnpm lint           # Run linter
```

## Git Commands

```bash
# Initialize repository
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit"

# Add remote repository
git remote add origin <your-repo-url>

# Push to GitHub
git push -u origin main

# Check status
git status

# View changes
git diff

# Create new branch
git checkout -b feature/new-feature

# Switch branches
git checkout main

# Merge branch
git merge feature/new-feature
```

## Dependency Management

```bash
# Install new package
npm install package-name

# Install as dev dependency
npm install --save-dev package-name

# Update all packages
npm update

# Check for outdated packages
npm outdated

# Remove package
npm uninstall package-name

# Clear npm cache
npm cache clean --force

# Reinstall all dependencies
rm -rf node_modules package-lock.json
npm install
```

## Environment Management

```bash
# Create .env.local file
touch .env.local

# View environment variables
cat .env.local

# Copy example to local
cp .env.example .env.local

# Edit environment file
nano .env.local
```

## Build & Production

```bash
# Create production build
npm run build

# Analyze build size
npm run build -- --analyze

# Start production server
npm start

# Test production build locally
npm run build && npm start
```

## Debugging Commands

```bash
# Start with debugging
NODE_OPTIONS='--inspect' npm run dev

# Clear Next.js cache
rm -rf .next

# Clear all caches and rebuild
rm -rf .next node_modules package-lock.json
npm install
npm run build

# Check Node.js version
node --version

# Check npm version
npm --version

# Check installed packages
npm list

# Check specific package version
npm list package-name
```

## Port Management

```bash
# Check what's using port 3000
lsof -ti:3000

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Kill process on specific port (macOS/Linux)
kill -9 $(lsof -ti:3000)

# Windows equivalent
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

## File Operations

```bash
# Create new component
touch components/NewComponent.tsx

# Create new API route
mkdir -p app/api/new-route
touch app/api/new-route/route.ts

# View file contents
cat filename.ts

# Edit file
nano filename.ts
# or
code filename.ts

# Find files
find . -name "*.tsx"

# Search in files
grep -r "search-term" .

# Count lines of code
find . -name "*.tsx" -o -name "*.ts" | xargs wc -l
```

## Testing & Quality

```bash
# Run type checking
npx tsc --noEmit

# Format code (if Prettier installed)
npx prettier --write .

# Check code style
npm run lint

# Auto-fix lint issues
npm run lint -- --fix
```

## Docker Commands

```bash
# Build Docker image
docker build -t fitness-coach-app .

# Run container
docker run -p 3000:3000 fitness-coach-app

# Run with environment variables
docker run -p 3000:3000 \
  -e OPENAI_API_KEY=your-key \
  -e ELEVENLABS_API_KEY=your-key \
  fitness-coach-app

# List running containers
docker ps

# Stop container
docker stop <container-id>

# Remove container
docker rm <container-id>

# View logs
docker logs <container-id>

# Execute command in container
docker exec -it <container-id> /bin/sh
```

## Deployment Commands

### Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy to preview
vercel

# Deploy to production
vercel --prod

# View logs
vercel logs

# List deployments
vercel ls

# Remove deployment
vercel rm <deployment-url>
```

### Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy

# Deploy to production
netlify deploy --prod

# View logs
netlify logs
```

### Railway
```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Initialize project
railway init

# Deploy
railway up

# View logs
railway logs
```

## Performance & Monitoring

```bash
# Analyze bundle size
npm run build
# Then check .next/analyze/

# Check lighthouse score
npx lighthouse http://localhost:3000

# Profile build
npm run build -- --profile

# Check memory usage
node --trace-gc app.js
```

## Database Commands (if added later)

```bash
# Prisma (example)
npx prisma init
npx prisma generate
npx prisma migrate dev
npx prisma studio
```

## Useful Development Shortcuts

```bash
# Kill and restart dev server quickly
Ctrl+C (to stop)
npm run dev (to restart)

# Clear terminal
clear
# or
Ctrl+L

# Run previous command
!!

# Search command history
Ctrl+R
```

## Troubleshooting Commands

```bash
# Fix permission issues
sudo chown -R $USER:$GROUP .

# Fix missing dependencies
npm install --legacy-peer-deps

# Reset everything
rm -rf node_modules .next package-lock.json
npm install
npm run build

# Check for security vulnerabilities
npm audit

# Fix security vulnerabilities
npm audit fix

# Update Next.js
npm install next@latest react@latest react-dom@latest

# Verify installation
npm run dev
# Then open http://localhost:3000
```

## VS Code Integration

```bash
# Open project in VS Code
code .

# Open specific file
code filename.tsx

# Install recommended extensions
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
code --install-extension bradlc.vscode-tailwindcss
```

## API Testing

```bash
# Test API endpoint with curl
curl -X POST http://localhost:3000/api/generate-plan \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","age":25}'

# Test with httpie (if installed)
http POST localhost:3000/api/generate-plan name=Test age=25

# Test with Postman (GUI tool)
# Import collection and test endpoints
```

## Environment-Specific Commands

### Development
```bash
NODE_ENV=development npm run dev
```

### Production
```bash
NODE_ENV=production npm start
```

### Testing
```bash
NODE_ENV=test npm run test
```

## Quick Reference Card

| Task | Command |
|------|---------|
| Start dev | `npm run dev` |
| Build | `npm run build` |
| Start prod | `npm start` |
| Install deps | `npm install` |
| Add package | `npm install <pkg>` |
| Clear cache | `rm -rf .next` |
| Check port | `lsof -ti:3000` |
| Kill port | `lsof -ti:3000 \| xargs kill -9` |
| Deploy | `vercel` |

## Pro Tips

```bash
# Create alias for common commands (add to ~/.bashrc or ~/.zshrc)
alias nd="npm run dev"
alias nb="npm run build"
alias ni="npm install"

# Use npx to run packages without installing
npx create-next-app@latest

# Check if port is available
nc -zv localhost 3000

# Monitor file changes
watch -n 1 ls -la

# Find large files
du -sh * | sort -rh | head -10
```

---

**Keep this reference handy for quick access to all commands!** 📝
