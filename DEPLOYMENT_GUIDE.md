# Smart City Citizen Management System - Deployment Guide

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Pre-Deployment Checklist](#pre-deployment-checklist)
3. [Deploy to Vercel (Recommended)](#deploy-to-vercel-recommended)
4. [Deploy to Other Platforms](#deploy-to-other-platforms)
5. [Post-Deployment Setup](#post-deployment-setup)
6. [Testing & Monitoring](#testing--monitoring)

---

## Prerequisites

Before deploying, ensure you have:

### Required Tools
- **Git** installed (https://git-scm.com/)
- **Node.js 18+** installed (https://nodejs.org/)
- **npm/pnpm** package manager
- A **GitHub** account (for version control)
- A **Vercel** account (free at https://vercel.com)

### Local Setup
1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Test locally:
   ```bash
   pnpm run dev
   ```
   Visit http://localhost:3000 to verify everything works

---

## Pre-Deployment Checklist

### Code Quality
- [ ] No console.log() statements remain in production code
- [ ] TypeScript builds without errors: `pnpm run build`
- [ ] ESLint passes: `pnpm run lint`
- [ ] All broken links fixed
- [ ] Environment variables documented

### Functionality Testing
- [ ] Landing page loads and all feature links work
- [ ] Login/Register pages function
- [ ] Dashboard loads with mock data
- [ ] Map displays issues correctly
- [ ] Report issue form submits
- [ ] Issue details page loads
- [ ] Admin dashboard accessible
- [ ] Dark mode toggle works
- [ ] Mobile responsive on iOS/Android

### Performance
- [ ] Images are optimized
- [ ] No large dependencies bloating bundle
- [ ] Lighthouse score > 90 (if possible)

### Security
- [ ] No API keys in source code
- [ ] No sensitive data in git history
- [ ] HTTPS enabled on domain

---

## Deploy to Vercel (Recommended)

### Option 1: Using Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy from project directory:**
   ```bash
   vercel
   ```

4. **Follow prompts:**
   - Project name: `smart-city-management`
   - Framework preset: `Next.js`
   - Root directory: `.`
   - Build command: Keep default
   - Output directory: Keep default

5. **Visit your deployment URL** (provided in terminal output)

### Option 2: GitHub Integration (Recommended for Teams)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Smart City Management System"
   git remote add origin https://github.com/YOUR_USERNAME/smart-city-management.git
   git push -u origin main
   ```

2. **Connect to Vercel:**
   - Go to https://vercel.com/dashboard
   - Click "Add New" → "Project"
   - Select your GitHub repository
   - Vercel auto-detects Next.js
   - Click "Deploy"

3. **Automatic Deployments:**
   - Every push to `main` branch auto-deploys
   - Pull request previews automatically created

### Option 3: Using v0 "Publish" Button

1. Open the preview in v0
2. Click the **"Publish"** button in top right
3. Choose "Deploy to Vercel"
4. Follow the authorization flow
5. Your app will be live in seconds

---

## Deploy to Other Platforms

### Deploy to Netlify

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build the project:**
   ```bash
   pnpm run build
   ```

3. **Deploy:**
   ```bash
   netlify deploy --prod --dir=.next
   ```

### Deploy to AWS Amplify

1. **Push to GitHub** (required for Amplify)

2. **Go to AWS Amplify Console:**
   - https://console.aws.amazon.com/amplify/

3. **Create new app:**
   - Connect GitHub repository
   - Select main branch
   - Build settings auto-detected
   - Click "Deploy"

### Deploy to DigitalOcean App Platform

1. **Push to GitHub**

2. **Go to DigitalOcean App Platform:**
   - https://cloud.digitalocean.com/apps

3. **Create new app:**
   - Connect GitHub repo
   - Select main branch
   - Choose Node.js buildpack
   - HTTP routes: `/` to port `3000`
   - Click "Create Resources"

### Deploy Using Docker

1. **Create Dockerfile:**
   ```dockerfile
   FROM node:18-alpine
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci
   COPY . .
   RUN npm run build
   EXPOSE 3000
   CMD ["npm", "start"]
   ```

2. **Build and push:**
   ```bash
   docker build -t smart-city:latest .
   docker run -p 3000:3000 smart-city:latest
   ```

3. **Deploy to Docker Hub or container service**

---

## Post-Deployment Setup

### 1. Domain Configuration

**For Vercel:**
- Dashboard → Settings → Domains
- Add your custom domain (e.g., `smartcity.com`)
- Update DNS records with provided values
- Wait 24-48 hours for DNS propagation

**DNS Records to Add:**
```
CNAME: www → cname.vercel.com
A:     @ → your-vercel-ip
```

### 2. Environment Variables

Currently using **mock data**. For real implementation:

1. **Add to deployment platform:**
   - Go to Settings/Environment Variables
   - Add required variables:
     ```
     NEXT_PUBLIC_API_URL=https://api.yoursite.com
     DATABASE_URL=your_database_connection_string
     MAPBOX_TOKEN=your_mapbox_access_token
     JWT_SECRET=your_jwt_secret_key
     ```

2. **Never commit sensitive data** to Git

### 3. Database Setup (When Ready)

For future real data implementation:

**Option A: Supabase (Recommended)**
- Create account at https://supabase.com
- Create new project
- Copy connection string
- Add to environment variables

**Option B: Neon PostgreSQL**
- Create account at https://neon.tech
- Create database
- Copy connection string
- Add to environment variables

**Option C: MongoDB Atlas**
- Create account at https://www.mongodb.com/cloud/atlas
- Create cluster
- Copy connection string
- Add to environment variables

### 4. Authentication Setup (When Ready)

For real authentication:

**Option A: Supabase Auth (Recommended)**
- Already set up if using Supabase
- Enable authentication methods
- Add redirect URLs

**Option B: Auth.js (NextAuth)**
```bash
pnpm add next-auth
```

**Option C: Clerk**
- Go to https://clerk.com
- Create application
- Add credentials to environment

### 5. Map Configuration (When Ready)

**For Mapbox GL:**
1. Create account at https://www.mapbox.com
2. Create access token
3. Add to environment variables:
   ```
   NEXT_PUBLIC_MAPBOX_TOKEN=your_token
   ```

---

## Testing & Monitoring

### Performance Monitoring

**Using Vercel Analytics:**
- Automatically enabled on Vercel
- Dashboard → Analytics
- Monitor Core Web Vitals

**Using Google Analytics:**
```bash
pnpm add @react-google-analytics/core
```

### Error Tracking

**Using Sentry:**
```bash
pnpm add @sentry/nextjs
```

### Load Testing

```bash
# Test your deployed site
ab -n 100 -c 10 https://your-domain.com
```

### Browser Testing

- Test in Chrome, Firefox, Safari, Edge
- Test on iPhone, Android devices
- Check Google PageSpeed Insights

---

## Continuous Integration/Deployment

### GitHub Actions (Auto-Deploy)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: vercel/action@main
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

### Pull Request Previews

Vercel automatically creates preview URLs for every pull request. Share these with team members for review before merging to production.

---

## Troubleshooting

### Build Fails

```bash
# Clear cache and rebuild
pnpm install
pnpm run build
```

### Pages Not Found

- Check routes in `/app` folder
- Ensure file extensions are `.tsx` or `.ts`
- Restart dev server

### Styling Issues

- Clear `.next` cache:
  ```bash
  rm -rf .next
  pnpm run build
  ```

### Performance Slow

- Check Network tab in DevTools
- Optimize images
- Reduce JavaScript bundle size

### Mobile Responsive Issues

- Test in Chrome DevTools mobile mode
- Check Tailwind responsive prefixes (sm:, md:, lg:)

---

## Production Checklist

Before going live:

- [ ] Domain name registered and configured
- [ ] SSL certificate active (automatic on Vercel)
- [ ] Analytics set up
- [ ] Error tracking configured
- [ ] Backup strategy in place
- [ ] Update privacy policy
- [ ] Update terms of service
- [ ] Add robots.txt and sitemap.xml
- [ ] SEO meta tags optimized
- [ ] 404 page created
- [ ] Contact form working
- [ ] Support documentation ready
- [ ] Team trained on deployment

---

## Monitoring & Maintenance

### Weekly Tasks
- Review error logs
- Check site performance metrics
- Monitor uptime status

### Monthly Tasks
- Update dependencies: `pnpm update`
- Review security vulnerabilities
- Analyze user feedback

### Quarterly Tasks
- Full site audit
- Performance optimization
- User testing feedback implementation

---

## Rollback Procedure

If deployment has issues:

**Vercel:**
1. Dashboard → Deployments
2. Find previous working deployment
3. Click the three dots → "Promote to Production"

**GitHub:**
```bash
git revert <commit-hash>
git push origin main
```

---

## Support & Resources

- **Vercel Docs:** https://vercel.com/docs
- **Next.js Docs:** https://nextjs.org/docs
- **Tailwind CSS:** https://tailwindcss.com
- **shadcn/ui:** https://ui.shadcn.com
- **Get Help:** Open issue on GitHub or contact support

---

**Last Updated:** 2026-04-15
**Version:** 1.0
