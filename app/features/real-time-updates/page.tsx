'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Clock, Bell, Zap, TrendingUp, MessageSquare, AlertCircle } from 'lucide-react';

export default function RealTimeUpdatesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4 text-primary hover:text-primary/80">
            <Clock className="h-4 w-4" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold">Real-Time Updates</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Get instant notifications about status changes and progress
          </p>
        </div>
      </header>

      {/* Key Benefits */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Stay Informed</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Card className="border border-border p-6">
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-primary/10 p-3 flex-shrink-0">
                  <Bell className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Instant Notifications</h3>
                  <p className="text-sm text-muted-foreground">
                    Receive push notifications when issues you follow are updated
                  </p>
                </div>
              </div>
            </Card>

            <Card className="border border-border p-6">
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-accent/10 p-3 flex-shrink-0">
                  <MessageSquare className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Comment Updates</h3>
                  <p className="text-sm text-muted-foreground">
                    Get notified when others comment on issues you're tracking
                  </p>
                </div>
              </div>
            </Card>

            <Card className="border border-border p-6">
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-green-500/10 p-3 flex-shrink-0">
                  <Zap className="h-6 w-6 text-green-500" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Status Changes</h3>
                  <p className="text-sm text-muted-foreground">
                    Know immediately when issues move to in-progress or resolved
                  </p>
                </div>
              </div>
            </Card>

            <Card className="border border-border p-6">
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-orange-500/10 p-3 flex-shrink-0">
                  <TrendingUp className="h-6 w-6 text-orange-500" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Activity Feed</h3>
                  <p className="text-sm text-muted-foreground">
                    See a personalized feed of updates from your followed issues
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="border-y border-border bg-card py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Technology Behind It</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <Card className="border border-border p-6">
              <h3 className="font-semibold mb-2">WebSocket Connection</h3>
              <p className="text-sm text-muted-foreground">
                Persistent real-time connection for instantaneous updates without delays
              </p>
            </Card>
            <Card className="border border-border p-6">
              <h3 className="font-semibold mb-2">Smart Filtering</h3>
              <p className="text-sm text-muted-foreground">
                Only notifications you care about - customize your preferences
              </p>
            </Card>
            <Card className="border border-border p-6">
              <h3 className="font-semibold mb-2">Multi-Channel Delivery</h3>
              <p className="text-sm text-muted-foreground">
                Email, SMS, push notifications - choose how you want to be notified
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Notification Types */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Types of Updates You'll Receive</h2>
          <div className="space-y-4">
            {[
              {
                title: 'Issue Status Changed',
                desc: 'Your reported issue moved to in-progress or was resolved',
              },
              {
                title: 'New Comment',
                desc: 'Someone commented on an issue you are following',
              },
              {
                title: 'Official Response',
                desc: 'City officials left a comment with updates or timeline',
              },
              {
                title: 'Resolution Confirmation',
                desc: 'An issue you reported has been marked as resolved',
              },
              {
                title: 'Similar Issue Found',
                desc: 'New report found for same or nearby issue location',
              },
              {
                title: 'Activity in Your Area',
                desc: 'New issues reported in neighborhoods you follow',
              },
            ].map((notif, idx) => (
              <Card key={idx} className="border border-border p-4">
                <div className="flex items-start gap-4">
                  <AlertCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold">{notif.title}</h3>
                    <p className="text-sm text-muted-foreground">{notif.desc}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Never Miss an Update</h2>
          <p className="text-muted-foreground mb-6">
            Stay connected to issues that matter to your community
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/register">
              <Button className="bg-primary hover:bg-primary/90">Create Account</Button>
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
