# AI Fitness Coach - Setup Commands

## Complete Setup Instructions

### Step 1: Navigate to Project Directory
```bash
cd fitness-coach-app
```

### Step 2: Install All Dependencies
```bash
npm install
```

This will install:
- next (14.2.3)
- react (18.3.1)
- react-dom (18.3.1)
- openai (4.47.1)
- framer-motion (11.2.10)
- lucide-react (0.379.0)
- jspdf (2.5.1)
- html2canvas (1.4.1)
- axios (1.7.2)
- TypeScript and dev dependencies

### Step 3: Create Environment File
```bash
# Copy the example file
cp .env.example .env.local

# Open and edit the file
nano .env.local
# or
code .env.local
```

Add your API keys:
```
OPENAI_API_KEY=sk-proj-your-actual-key-here
ELEVENLABS_API_KEY=your-elevenlabs-key-here
```

### Step 4: Run Development Server
```bash
npm run dev
```

The app will be available at: http://localhost:3000

## Alternative: Using Yarn

```bash
# Install dependencies
yarn install

# Run development server
yarn dev

# Build for production
yarn build

# Start production server
yarn start
```

## Alternative: Using pnpm

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

## Production Build

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

## Verify Installation

After running `npm run dev`, you should see:
```
- ready started server on 0.0.0.0:3000, url: http://localhost:3000
- event compiled client and server successfully
```

## Common Commands Reference

| Command | Description |
|---------|-------------|
| `npm install` | Install all dependencies |
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Run production server |
| `npm run lint` | Check code quality |

## Testing the Application

1. **Open browser**: Navigate to http://localhost:3000
2. **Fill the form**: Enter your fitness details
3. **Generate plan**: Click "Generate My Fitness Plan"
4. **Test features**:
   - Try dark mode toggle
   - Click "Read Workout Plan" for voice
   - Click on exercises/meals for images
   - Export to PDF

## Environment Variables Checklist

Make sure you have these in `.env.local`:

✅ OPENAI_API_KEY - For GPT-4 and DALL-E
✅ ELEVENLABS_API_KEY - For text-to-speech

Optional:
- ANTHROPIC_API_KEY - If using Claude
- GOOGLE_API_KEY - If using Gemini

## Port Already in Use?

If port 3000 is busy:
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or run on different port
npm run dev -- -p 3001
```

## Troubleshooting Installation

### Issue: npm install fails
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Issue: TypeScript errors
```bash
# Ensure TypeScript is installed
npm install --save-dev typescript @types/react @types/node
```

### Issue: Module not found
```bash
# Clear Next.js cache
rm -rf .next

# Restart dev server
npm run dev
```

## System Requirements

- **Node.js**: Version 18.17 or higher
- **npm**: Version 9 or higher
- **Operating System**: macOS, Windows, Linux
- **Browser**: Chrome, Firefox, Safari, Edge (latest versions)
- **RAM**: Minimum 4GB recommended
- **Disk Space**: ~500MB for node_modules

## Getting API Keys

### OpenAI
1. Visit: https://platform.openai.com/api-keys
2. Sign in or create account
3. Click "Create new secret key"
4. Copy key (starts with sk-proj- or sk-)
5. Add to .env.local

### ElevenLabs
1. Visit: https://elevenlabs.io
2. Sign up for free account
3. Go to Profile → API Keys
4. Copy your key
5. Add to .env.local

## Quick Start (TL;DR)

```bash
cd fitness-coach-app
npm install
cp .env.example .env.local
# Add your API keys to .env.local
npm run dev
```

Open http://localhost:3000 and start using the app!

## Next Steps

After setup:
1. ✅ Test the form submission
2. ✅ Verify AI plan generation works
3. ✅ Test voice features
4. ✅ Try image generation
5. ✅ Export a PDF
6. ✅ Toggle dark mode

## Deployment

### Deploy to Vercel (Free)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or:
1. Push to GitHub
2. Import in Vercel dashboard
3. Add environment variables
4. Deploy!

## Need Help?

- Check README.md for detailed documentation
- Review Next.js docs: https://nextjs.org/docs
- OpenAI API docs: https://platform.openai.com/docs
- ElevenLabs docs: https://docs.elevenlabs.io

---

**Happy Coding! 💪🏋️‍♂️**
