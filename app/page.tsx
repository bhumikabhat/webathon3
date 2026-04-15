'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  MapPin,
  AlertCircle,
  TrendingUp,
  Users,
  Clock,
  BarChart3,
  CheckCircle2,
  Shield,
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-primary p-2">
                <MapPin className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">CityHub</span>
            </div>
            <div className="flex gap-4">
              <Link href="/login">
                <Button variant="outline">Login</Button>
              </Link>
              <Link href="/register">
                <Button className="bg-primary hover:bg-primary/90">Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-6xl">
              Give Your City a Voice
            </h1>
            <p className="mt-6 text-xl text-muted-foreground">
              Report issues, track resolutions, and help build a better community. Real-time
              updates from city administrators and transparent management of public concerns.
            </p>
            <div className="mt-10 flex gap-4 justify-center">
              <Link href="/register">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Start Reporting
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline">
                  View Issues
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-card py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary">2,847</div>
              <p className="mt-2 text-sm text-muted-foreground">Active Issues</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent">892</div>
              <p className="mt-2 text-sm text-muted-foreground">Resolved This Month</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary">15.2k</div>
              <p className="mt-2 text-sm text-muted-foreground">Engaged Citizens</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold sm:text-4xl">Key Features</h2>
            <p className="mt-4 text-muted-foreground">
              Everything you need to report and track city issues
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Feature Card 1 */}
            <Link href="/features/interactive-maps">
              <Card className="border border-border p-6 hover:shadow-lg transition-shadow cursor-pointer h-full hover:border-primary/50">
                <div className="rounded-lg bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">Interactive Maps</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Locate issues on a detailed city map with color-coded severity levels.
                </p>
              </Card>
            </Link>

            {/* Feature Card 2 */}
            <Link href="/features/smart-reporting">
              <Card className="border border-border p-6 hover:shadow-lg transition-shadow cursor-pointer h-full hover:border-primary/50">
                <div className="rounded-lg bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <AlertCircle className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">Smart Reporting</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Report issues with photos, detailed descriptions, and precise locations.
                </p>
              </Card>
            </Link>

            {/* Feature Card 3 */}
            <Link href="/features/real-time-updates">
              <Card className="border border-border p-6 hover:shadow-lg transition-shadow cursor-pointer h-full hover:border-primary/50">
                <div className="rounded-lg bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">Real-Time Updates</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Get instant notifications about status changes and progress on your reports.
                </p>
              </Card>
            </Link>

            {/* Feature Card 4 */}
            <Link href="/features/analytics-dashboard">
              <Card className="border border-border p-6 hover:shadow-lg transition-shadow cursor-pointer h-full hover:border-primary/50">
                <div className="rounded-lg bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">Analytics Dashboard</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  View city-wide statistics and trends for different issue categories.
                </p>
              </Card>
            </Link>

            {/* Feature Card 5 */}
            <Link href="/features/community-driven">
              <Card className="border border-border p-6 hover:shadow-lg transition-shadow cursor-pointer h-full hover:border-primary/50">
                <div className="rounded-lg bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">Community Driven</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Comment on issues, support other reports, and engage with your community.
                </p>
              </Card>
            </Link>

            {/* Feature Card 6 */}
            <Link href="/features/transparency">
              <Card className="border border-border p-6 hover:shadow-lg transition-shadow cursor-pointer h-full hover:border-primary/50">
                <div className="rounded-lg bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">Transparency</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  See how your tax dollars are being used to improve your city.
                </p>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="border-y border-border bg-card py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold sm:text-4xl">How It Works</h2>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-4">
            {[
              { number: 1, title: 'Report', desc: 'Found an issue? Report it with details and location.' },
              { number: 2, title: 'Track', desc: 'Monitor status updates from city administrators.' },
              { number: 3, title: 'Engage', desc: 'Comment and support other community members.' },
              { number: 4, title: 'Resolve', desc: 'See issues get resolved and improvements made.' },
            ].map((step) => (
              <div key={step.number} className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                  {step.number}
                </div>
                <h3 className="font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg bg-primary/5 border border-primary/20 p-12 text-center">
            <h2 className="text-3xl font-bold">Ready to Make a Difference?</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Join thousands of citizens helping to improve our city
            </p>
            <div className="mt-8 flex gap-4 justify-center">
              <Link href="/register">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Create Account
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-4">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="rounded-lg bg-primary p-1.5">
                  <MapPin className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="font-bold">CityHub</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Empowering citizens to build better cities
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="text-muted-foreground hover:foreground">Features</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:foreground">Pricing</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:foreground">Blog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="text-muted-foreground hover:foreground">About</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:foreground">Contact</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:foreground">Privacy</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="text-muted-foreground hover:foreground">Terms</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:foreground">Privacy</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:foreground">Cookies</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 CityHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
