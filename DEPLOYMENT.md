# Deployment Guide

## Deploy to Vercel (Recommended - Free Tier Available)

### Option 1: Deploy via Vercel Dashboard

1. **Push code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js

3. **Add Environment Variables**
   - In project settings → Environment Variables
   - Add:
     - `OPENAI_API_KEY`
     - `ELEVENLABS_API_KEY`
     - (Optional) `ANTHROPIC_API_KEY`

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your app is live!

### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Follow prompts and add environment variables when asked
```

## Deploy to Netlify

1. **Build command**: `npm run build`
2. **Publish directory**: `.next`
3. **Add environment variables** in Netlify dashboard
4. **Enable Next.js runtime** (Netlify automatically detects)

## Deploy to Railway

1. **Create new project** on [railway.app](https://railway.app)
2. **Connect GitHub repository**
3. **Add environment variables**:
   ```
   OPENAI_API_KEY=your-key
   ELEVENLABS_API_KEY=your-key
   ```
4. **Deploy automatically** on push

## Deploy to Render

1. **Create new Web Service**
2. **Connect repository**
3. **Configure**:
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
4. **Add environment variables**
5. **Deploy**

## Deploy to DigitalOcean App Platform

1. **Create new app**
2. **Connect GitHub**
3. **Configure build**:
   - Build Command: `npm run build`
   - Run Command: `npm start`
4. **Add environment variables**
5. **Deploy**

## Deploy to AWS (Advanced)

### Using AWS Amplify

1. **Connect repository** to AWS Amplify
2. **Configure build settings**:
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm install
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```
3. **Add environment variables**
4. **Deploy**

### Using EC2 (Manual)

1. **Launch EC2 instance** (Ubuntu)
2. **Install Node.js**:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```
3. **Clone repository**:
   ```bash
   git clone <your-repo>
   cd fitness-coach-app
   ```
4. **Install dependencies**:
   ```bash
   npm install
   ```
5. **Create .env.local**:
   ```bash
   nano .env.local
   # Add your API keys
   ```
6. **Build and start**:
   ```bash
   npm run build
   npm start
   ```
7. **Use PM2 for process management**:
   ```bash
   npm install -g pm2
   pm2 start npm --name "fitness-app" -- start
   pm2 startup
   pm2 save
   ```
8. **Configure nginx** as reverse proxy (optional)

## Docker Deployment

### Create Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

### Create .dockerignore

```
node_modules
.next
.git
.env.local
```

### Build and Run

```bash
# Build image
docker build -t fitness-coach-app .

# Run container
docker run -p 3000:3000 \
  -e OPENAI_API_KEY=your-key \
  -e ELEVENLABS_API_KEY=your-key \
  fitness-coach-app
```

### Deploy to Docker Hub

```bash
# Tag image
docker tag fitness-coach-app yourusername/fitness-coach-app

# Push to Docker Hub
docker push yourusername/fitness-coach-app
```

## Environment Variables Checklist

Before deploying, ensure these are set:

### Required
- ✅ `OPENAI_API_KEY` - For AI plan generation and image creation
- ✅ `ELEVENLABS_API_KEY` - For text-to-speech features

### Optional
- `ANTHROPIC_API_KEY` - If using Claude instead of GPT-4
- `GOOGLE_API_KEY` - If using Gemini
- `REPLICATE_API_KEY` - If using Replicate for images

## Post-Deployment Checklist

After deployment:

1. ✅ Test form submission
2. ✅ Verify AI plan generation
3. ✅ Test voice features (may require HTTPS)
4. ✅ Test image generation
5. ✅ Try PDF export
6. ✅ Test dark mode toggle
7. ✅ Check mobile responsiveness
8. ✅ Monitor API usage and costs

## Custom Domain Setup (Vercel)

1. Go to project settings
2. Click "Domains"
3. Add your custom domain
4. Update DNS records as instructed
5. Wait for SSL certificate (automatic)

## Monitoring and Analytics

### Vercel Analytics (Built-in)
- Automatically tracks page views
- Performance metrics
- No configuration needed

### Google Analytics
1. Create GA4 property
2. Add tracking code to `app/layout.tsx`
3. Deploy changes

### Sentry (Error Tracking)
```bash
npm install @sentry/nextjs
npx @sentry/wizard@latest -i nextjs
```

## Performance Optimization

### Enable Edge Runtime (Faster Response)
In API routes, add:
```typescript
export const runtime = 'edge';
```

### Enable Image Optimization
Already configured in `next.config.js`

### Enable Caching
Add cache headers for static assets

## Troubleshooting Deployment

### Build Fails
- Check Node.js version matches (18+)
- Ensure all dependencies are in package.json
- Check for TypeScript errors

### API Routes Not Working
- Verify environment variables are set
- Check API route paths are correct
- Review server logs

### Images Not Loading
- Check image domains in next.config.js
- Verify CORS settings
- Test API keys

### Voice Features Not Working
- HTTPS is required for microphone/audio
- Check ElevenLabs API quota
- Verify browser compatibility

## Cost Estimation

### Free Tier Limits
- **Vercel**: Free for personal projects
- **OpenAI**: Pay-per-use (GPT-4: ~$0.03/1K tokens)
- **ElevenLabs**: 10K characters/month free
- **DALL-E**: ~$0.04 per image

### Monthly Cost Estimate (100 users)
- Hosting: $0 (Vercel free tier)
- OpenAI: ~$10-20
- ElevenLabs: ~$5-10
- Total: ~$15-30/month

## Scaling Considerations

For high traffic:
- Consider caching AI responses
- Implement rate limiting
- Use Redis for session storage
- Add CDN for static assets
- Monitor API costs

## Support

Need help with deployment?
- Check platform documentation
- Review build logs
- Test locally first
- Verify all environment variables

---

**Ready to deploy? Choose your platform and follow the steps above!** 🚀
