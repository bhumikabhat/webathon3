'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { BarChart3, TrendingUp, PieChart, LineChart } from 'lucide-react';
import { useStore } from '@/lib/store';

export default function AnalyticsDashboardPage() {
  const { issues } = useStore();

  const stats = {
    total: issues.length,
    open: issues.filter(i => i.status === 'open').length,
    inProgress: issues.filter(i => i.status === 'in-progress').length,
    resolved: issues.filter(i => i.status === 'resolved').length,
    avgResolutionTime: '4.2 days',
  };

  const categories = {
    pothole: issues.filter(i => i.category === 'pothole').length,
    light: issues.filter(i => i.category === 'broken-light').length,
    trash: issues.filter(i => i.category === 'trash').length,
    graffiti: issues.filter(i => i.category === 'graffiti').length,
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4 text-primary hover:text-primary/80">
            <BarChart3 className="h-4 w-4" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold">Analytics Dashboard</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            View city-wide statistics and trends for different issue categories
          </p>
        </div>
      </header>

      {/* Key Metrics */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Key Metrics</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            <Card className="border border-border p-6">
              <p className="text-sm text-muted-foreground">Total Issues</p>
              <p className="text-3xl font-bold text-primary mt-2">{stats.total}</p>
              <p className="text-xs text-muted-foreground mt-2">All time</p>
            </Card>
            <Card className="border border-border p-6">
              <p className="text-sm text-muted-foreground">Open</p>
              <p className="text-3xl font-bold text-accent mt-2">{stats.open}</p>
              <p className="text-xs text-muted-foreground mt-2">Awaiting action</p>
            </Card>
            <Card className="border border-border p-6">
              <p className="text-sm text-muted-foreground">In Progress</p>
              <p className="text-3xl font-bold text-blue-500 mt-2">{stats.inProgress}</p>
              <p className="text-xs text-muted-foreground mt-2">Being worked on</p>
            </Card>
            <Card className="border border-border p-6">
              <p className="text-sm text-muted-foreground">Resolved</p>
              <p className="text-3xl font-bold text-green-500 mt-2">{stats.resolved}</p>
              <p className="text-xs text-muted-foreground mt-2">Completed</p>
            </Card>
            <Card className="border border-border p-6">
              <p className="text-sm text-muted-foreground">Avg Resolution</p>
              <p className="text-3xl font-bold text-primary mt-2">{stats.avgResolutionTime}</p>
              <p className="text-xs text-muted-foreground mt-2">Time to resolve</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Category Breakdown */}
      <section className="border-y border-border bg-card py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Issues by Category</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="border border-border p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Potholes</h3>
                <PieChart className="h-5 w-5 text-primary" />
              </div>
              <p className="text-3xl font-bold">{categories.pothole}</p>
              <p className="text-xs text-muted-foreground mt-2">
                {Math.round((categories.pothole / stats.total) * 100)}% of issues
              </p>
            </Card>
            <Card className="border border-border p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Broken Lights</h3>
                <PieChart className="h-5 w-5 text-accent" />
              </div>
              <p className="text-3xl font-bold">{categories.light}</p>
              <p className="text-xs text-muted-foreground mt-2">
                {Math.round((categories.light / stats.total) * 100)}% of issues
              </p>
            </Card>
            <Card className="border border-border p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Trash/Litter</h3>
                <PieChart className="h-5 w-5 text-green-500" />
              </div>
              <p className="text-3xl font-bold">{categories.trash}</p>
              <p className="text-xs text-muted-foreground mt-2">
                {Math.round((categories.trash / stats.total) * 100)}% of issues
              </p>
            </Card>
            <Card className="border border-border p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Graffiti</h3>
                <PieChart className="h-5 w-5 text-blue-500" />
              </div>
              <p className="text-3xl font-bold">{categories.graffiti}</p>
              <p className="text-xs text-muted-foreground mt-2">
                {Math.round((categories.graffiti / stats.total) * 100)}% of issues
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Analytics Features */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Dashboard Features</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Card className="border border-border p-6">
              <div className="flex items-start gap-4">
                <LineChart className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2">Trend Analysis</h3>
                  <p className="text-sm text-muted-foreground">
                    Track how issue counts change over time with interactive graphs
                  </p>
                </div>
              </div>
            </Card>
            <Card className="border border-border p-6">
              <div className="flex items-start gap-4">
                <TrendingUp className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2">Performance Metrics</h3>
                  <p className="text-sm text-muted-foreground">
                    See how quickly the city resolves different types of issues
                  </p>
                </div>
              </div>
            </Card>
            <Card className="border border-border p-6">
              <div className="flex items-start gap-4">
                <BarChart3 className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2">Comparison Reports</h3>
                  <p className="text-sm text-muted-foreground">
                    Compare statistics across neighborhoods and time periods
                  </p>
                </div>
              </div>
            </Card>
            <Card className="border border-border p-6">
              <div className="flex items-start gap-4">
                <PieChart className="h-6 w-6 text-blue-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2">Custom Reports</h3>
                  <p className="text-sm text-muted-foreground">
                    Generate custom reports for your neighborhood or area of interest
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Explore the Data</h2>
          <p className="text-muted-foreground mb-6">
            Sign in to access the full analytics dashboard with advanced filters
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/dashboard">
              <Button className="bg-primary hover:bg-primary/90">View Analytics</Button>
            </Link>
            <Link href="/login">
              <Button variant="outline">Sign In</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
