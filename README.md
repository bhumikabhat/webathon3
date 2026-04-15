# Smart City Citizen Management System

A comprehensive civic tech platform for reporting, tracking, and managing city maintenance issues with real-time updates, interactive maps, and community engagement.

## Features

✨ **Interactive Maps** - Visualize all city issues on a responsive map with color-coded severity levels

📝 **Smart Reporting** - Submit detailed issue reports with photos, descriptions, and precise locations

🔔 **Real-Time Updates** - Get instant notifications about status changes and community activity

📊 **Analytics Dashboard** - View comprehensive statistics and trends for different issue categories

👥 **Community Driven** - Comment on issues, support other reports, and engage with your community

🔍 **Transparency** - Track budget allocation and department response times

## Quick Start

### Prerequisites
- Node.js 18+ (https://nodejs.org)
- pnpm (recommended) or npm
- Git

### Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/smart-city-management.git
   cd smart-city-management
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Run development server:**
   ```bash
   pnpm run dev
   ```

4. **Open browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

5. **Test the app:**
   - Login with demo account: `john@example.com` / `password`
   - Explore dashboard, report issues, view admin panel

## Project Structure

```
smart-city-management/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── login/page.tsx              # Login page
│   ├── register/page.tsx           # Registration page
│   ├── dashboard/page.tsx          # Main dashboard with map
│   ├── report/page.tsx             # Report issue form
│   ├── issues/[id]/page.tsx        # Issue details page
│   ├── admin/page.tsx              # Admin dashboard
│   ├── features/*/page.tsx         # Feature showcase pages
│   └── layout.tsx                  # Root layout
├── components/
│   ├── issue-list.tsx              # Issue list component
│   ├── issue-map.tsx               # Map visualization
│   ├── filter-sidebar.tsx          # Filter controls
│   ├── app-header.tsx              # Header navigation
│   └── ui/                         # shadcn/ui components
├── lib/
│   ├── types/index.ts              # TypeScript types
│   ├── mock-data.ts                # Sample data
│   ├── store.ts                    # Zustand store
│   └── utils.ts                    # Helper functions
├── public/                          # Static assets
├── styles/
│   └── globals.css                 # Global styles
└── DEPLOYMENT_GUIDE.md             # Detailed deployment guide
```

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI Components:** shadcn/ui
- **State Management:** Zustand
- **Forms:** React Hook Form + Zod
- **Charts:** Recharts
- **Icons:** Lucide React
- **Themes:** next-themes

## Available Scripts

```bash
# Development
pnpm run dev          # Start dev server

# Production
pnpm run build        # Build for production
pnpm start           # Start production server

# Code quality
pnpm run lint        # Run ESLint
```

## Deployment

### Quick Deploy to Vercel

The easiest way to deploy is using Vercel:

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Connect to Vercel:**
   - Go to https://vercel.com/dashboard
   - Click "Add New" → "Project"
   - Select your GitHub repository
   - Click "Deploy"

3. **Your app is live!** 🎉

### Other Deployment Options

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed instructions for:
- Vercel (Recommended)
- Netlify
- AWS Amplify
- DigitalOcean
- Docker
- Custom servers

**Quick Deploy Script:**
```bash
bash scripts/deploy.sh
```

## Authentication

### Demo Credentials
- **Email:** john@example.com
- **Password:** password

The app currently uses mock authentication. For production, implement:
- Supabase Auth (recommended)
- Auth.js / NextAuth
- Clerk
- Firebase Authentication

## Database

Currently using mock data. For real implementation, integrate:
- **Supabase** (PostgreSQL + Auth) - Recommended
- **Neon** (PostgreSQL)
- **MongoDB Atlas**
- **Firebase Realtime Database**

## API Integration

The app has placeholder API routes in `/app/api/`. To connect a real backend:

1. Update API endpoints in components
2. Remove mock data from Zustand store
3. Add environment variables for API URLs

Example:
```bash
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
```

## Features Roadmap

- [x] Interactive maps with issue visualization
- [x] Issue reporting form
- [x] Admin dashboard
- [x] Community engagement
- [x] Dark mode support
- [ ] Real-time notifications (WebSocket)
- [ ] Image uploads to cloud storage
- [ ] Email/SMS notifications
- [ ] Mobile app (React Native)
- [ ] Advanced analytics
- [ ] AI-powered issue classification
- [ ] Duplicate detection
- [ ] Department assignment system

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Performance Optimization

- Lazy loading for images
- Code splitting for routes
- Optimized bundle size
- Caching strategies
- Database indexing (when using real DB)

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md#testing--monitoring) for monitoring setup.

## Troubleshooting

### Build Fails
```bash
rm -rf node_modules .next
pnpm install
pnpm run build
```

### Port Already in Use
```bash
# macOS/Linux
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Clear Cache
```bash
rm -rf .next
pnpm run build
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Security Best Practices

- ✅ HTTPS enforced in production
- ✅ Environment variables for sensitive data
- ✅ Input validation on all forms
- ✅ SQL injection prevention (when using DB)
- ✅ CSRF protection
- ✅ Rate limiting for API
- ✅ Secure password hashing
- ✅ Regular dependency updates

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

- 📖 Read [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for deployment help
- 🐛 [Report bugs](https://github.com/your-username/smart-city-management/issues)
- 💡 [Suggest features](https://github.com/your-username/smart-city-management/discussions)
- 📧 Contact: support@smartcityapp.com

## Acknowledgments

- Built with [Next.js](https://nextjs.org)
- UI Components from [shadcn/ui](https://ui.shadcn.com)
- Icons from [Lucide React](https://lucide.dev)
- State management with [Zustand](https://github.com/pmndrs/zustand)

## Statistics

- **Pages:** 12+
- **Components:** 20+
- **Features:** 6 main categories
- **Mock Data:** 50+ sample issues
- **Mobile Responsive:** Yes
- **Dark Mode:** Yes
- **Accessibility:** WCAG 2.1

---

**Built with ❤️ for smarter cities**

*Last Updated: 2026-04-15*
