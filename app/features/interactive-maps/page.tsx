'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { MapPin, Zap, Target, Filter } from 'lucide-react';
import { useStore } from '@/lib/store';
import { IssueMap } from '@/components/issue-map';

export default function InteractiveMapsPage() {
  const { issues } = useStore();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4 text-primary hover:text-primary/80">
            <MapPin className="h-4 w-4" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold">Interactive Maps</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Visualize city issues on an interactive map with real-time updates
          </p>
        </div>
      </header>

      {/* Map Section */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-border overflow-hidden shadow-lg h-96">
            <IssueMap issues={issues} onMarkerClick={() => {}} />
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Card className="p-4 border border-border">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2">
                  <Zap className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Active Issues</p>
                  <p className="text-2xl font-bold">{issues.length}</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 border border-border">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-accent/10 p-2">
                  <Target className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Open</p>
                  <p className="text-2xl font-bold">{issues.filter(i => i.status === 'open').length}</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 border border-border">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-green-500/10 p-2">
                  <Filter className="h-5 w-5 text-green-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Resolved</p>
                  <p className="text-2xl font-bold">{issues.filter(i => i.status === 'resolved').length}</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-border bg-card py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Map Features</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Card className="border border-border p-6">
              <h3 className="font-semibold mb-2">Color-Coded Markers</h3>
              <p className="text-sm text-muted-foreground">
                Instantly identify issue severity with intuitive color coding. Orange for high priority, blue for standard, green for resolved.
              </p>
            </Card>
            <Card className="border border-border p-6">
              <h3 className="font-semibold mb-2">Real-Time Updates</h3>
              <p className="text-sm text-muted-foreground">
                Watch issues appear and update in real-time as residents and officials engage with the platform.
              </p>
            </Card>
            <Card className="border border-border p-6">
              <h3 className="font-semibold mb-2">Zoom & Pan Controls</h3>
              <p className="text-sm text-muted-foreground">
                Easily navigate the city with smooth zoom and pan controls to focus on specific neighborhoods.
              </p>
            </Card>
            <Card className="border border-border p-6">
              <h3 className="font-semibold mb-2">Click for Details</h3>
              <p className="text-sm text-muted-foreground">
                Click any marker to see full issue details, comments, and historical updates.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Explore the Map Today</h2>
          <p className="text-muted-foreground mb-6">
            Sign in to see all issues in your city
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/dashboard">
              <Button className="bg-primary hover:bg-primary/90">View Full Map</Button>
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
