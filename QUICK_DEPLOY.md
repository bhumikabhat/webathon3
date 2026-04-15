# Quick Deployment Guide - 5 Minutes to Live

Get your Smart City Management System live in minutes!

## Option 1: Deploy to Vercel (Easiest - Recommended)

### Step 1: Prepare (1 minute)
```bash
# Verify build works locally
pnpm run build
```

### Step 2: Push to GitHub (2 minutes)
```bash
# If starting fresh
git init
git add .
git commit -m "Smart City Management System ready for deployment"
git remote add origin https://github.com/YOUR_USERNAME/smart-city-management.git
git branch -M main
git push -u origin main

# If already have repo
git add .
git commit -m "Deploy version 1.0"
git push origin main
```

### Step 3: Deploy to Vercel (1 minute)
Option A - Via v0 UI (Fastest):
1. Click **"Publish"** button in top right
2. Select "Deploy to Vercel"
3. Authorize and confirm
4. Done! Your app is live ✨

Option B - Via Vercel Dashboard:
1. Go to https://vercel.com/dashboard
2. Click "Add New" → "Project"
3. Select your GitHub repo
4. Click "Deploy"
5. Done! ✨

Option C - Via Vercel CLI:
```bash
npm install -g vercel
vercel
```

### Step 4: Access Your Live Site (1 minute)
- Vercel provides a temporary URL immediately
- Add custom domain in Vercel Settings

---

## Option 2: Deploy to Netlify

### Step 1: Push to GitHub
Follow Step 2 above

### Step 2: Connect to Netlify
1. Go to https://netlify.com
2. Click "Add new site" → "Import an existing project"
3. Connect GitHub
4. Select repository
5. Deploy settings auto-detected
6. Click "Deploy"

---

## Option 3: Deploy Using CLI (Any Platform)

### Using provided script (Easiest)
```bash
bash scripts/deploy.sh
```

Then follow the interactive prompts to:
- Check prerequisites ✓
- Install dependencies ✓
- Build project ✓
- Choose deployment platform
- Deploy automatically

---

## Option 4: Docker Deployment

### Build and Run
```bash
# Build image
docker build -t smart-city:latest .

# Run locally
docker run -p 3000:3000 smart-city:latest

# Push to Docker Hub
docker push your-username/smart-city:latest
```

### Deploy to Container Services
- **AWS ECS** - Upload Docker image
- **Google Cloud Run** - Deploy container
- **DigitalOcean App Platform** - Select Docker
- **Render** - Connect GitHub + Docker

---

## Deployment Comparison Table

| Platform | Time | Cost | Difficulty | Best For |
|----------|------|------|------------|----------|
| **Vercel** | 2 min | Free tier | Very Easy | Startups, demos |
| **Netlify** | 3 min | Free tier | Easy | Static + serverless |
| **AWS** | 10 min | Free tier | Medium | Enterprise scale |
| **Docker** | 5 min | Varies | Medium | Full control |
| **DigitalOcean** | 5 min | $5/mo | Easy | Budget option |

---

## Post-Deployment Checklist

After deployment:

- [ ] Visit your live URL
- [ ] Test all pages load
- [ ] Try demo login (john@example.com / password)
- [ ] Check dark mode toggle
- [ ] Test responsive design on mobile
- [ ] Verify all feature links work

---

## Custom Domain Setup

### For Vercel:
1. Settings → Domains
2. Add your domain (smartcity.com)
3. Update DNS records:
   - Name: @ (or root)
   - Type: CNAME (or A)
   - Value: cname.vercel.com (or Vercel's IP)
4. Wait 24-48 hours for DNS sync

### For Netlify:
1. Domain management → Add domain
2. Update DNS to Netlify nameservers
3. Or add CNAME if using subdomain

---

## Monitoring After Deployment

### Check Deployment Status
- **Vercel:** https://vercel.com/dashboard → Deployments
- **Netlify:** https://app.netlify.com → Deploys
- GitHub Actions logs show build progress

### View Logs
- **Vercel:** Dashboard → Logs
- **Netlify:** Dashboard → Deploys → Logs
- Docker: `docker logs container-id`

### Performance Monitoring
- **Vercel:** Built-in analytics
- **Netlify:** Analytics included
- Add Google Analytics manually

---

## Troubleshooting

### Deployment Failed - Build Error
```
Error: Build failed

Solution:
1. Check error message in logs
2. Run locally: pnpm run build
3. Fix errors
4. Push again: git push
```

### Build Succeeds but Site Blank
```
Solution:
1. Check deployment logs
2. Verify routes in /app folder
3. Clear browser cache (Ctrl+Shift+Del)
4. Check console for errors (F12)
```

### Domain Not Working
```
Solution:
1. Wait 24-48 hours for DNS
2. Check DNS records: nslookup yourdomain.com
3. Verify CNAME points to deployment
4. Contact domain registrar if stuck
```

### Performance Issues
```
Solution:
1. Check Lighthouse score
2. Optimize images (already optimized)
3. Remove unused packages: pnpm prune
4. Check for console errors (F12)
```

---

## Environment Variables (Optional)

If you later add a real backend:

### For Vercel:
1. Settings → Environment Variables
2. Add variables (don't commit to git!)
3. Redeploy

### Example:
```
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
DATABASE_URL=postgresql://...
JWT_SECRET=your_secret_key
MAPBOX_TOKEN=your_token
```

---

## Going Live Checklist

**Before announcing to public:**

- [ ] Domain set up and working
- [ ] All pages tested in production
- [ ] Analytics configured
- [ ] Error tracking enabled
- [ ] Contact form working
- [ ] Privacy policy updated
- [ ] Terms of service updated
- [ ] About page accurate
- [ ] Team email/contact updated
- [ ] Social media linked
- [ ] SEO meta tags set
- [ ] Sitemap.xml created
- [ ] robots.txt configured

---

## Next Steps After Deployment

### Immediate (Day 1)
- [ ] Share deployment link with team
- [ ] Test all features on live site
- [ ] Monitor error logs
- [ ] Collect feedback

### Soon (Week 1)
- [ ] Set up analytics (Google Analytics)
- [ ] Add real database (Supabase/Neon)
- [ ] Implement real authentication
- [ ] Connect to backend API

### Later (Month 1)
- [ ] Implement real issue data
- [ ] Add email notifications
- [ ] Enable user accounts
- [ ] Set up admin moderation

---

## Getting Help

- **Vercel Support:** https://vercel.com/help
- **Netlify Support:** https://app.netlify.com/support
- **AWS Support:** https://aws.amazon.com/support
- **Documentation:** See DEPLOYMENT_GUIDE.md
- **GitHub Issues:** Report bugs in your repo

---

**You're ready to deploy! 🚀**

Choose your platform above and follow the 5-minute steps.

Any questions? Check DEPLOYMENT_GUIDE.md for detailed instructions.
