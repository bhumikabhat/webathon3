'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { AlertCircle, Upload, MapPin, Zap, CheckCircle2 } from 'lucide-react';

export default function SmartReportingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4 text-primary hover:text-primary/80">
            <AlertCircle className="h-4 w-4" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold">Smart Reporting</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Report city issues with photos, descriptions, and precise locations
          </p>
        </div>
      </header>

      {/* How It Works */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Reporting Process</h2>
          <div className="space-y-4">
            {[
              {
                icon: AlertCircle,
                title: 'Describe the Issue',
                desc: 'Clearly explain what problem you found and why it matters',
              },
              {
                icon: Upload,
                title: 'Add Photos',
                desc: 'Upload up to 5 photos from your device or camera to document the issue',
              },
              {
                icon: MapPin,
                title: 'Set Location',
                desc: 'Pin the exact location on the map or use GPS coordinates',
              },
              {
                icon: Zap,
                title: 'Categorize',
                desc: 'Select the issue category (pothole, broken light, trash, etc.)',
              },
              {
                icon: CheckCircle2,
                title: 'Submit',
                desc: 'Review and submit your report to city administrators',
              },
            ].map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-border bg-card py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Smart Features</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Card className="border border-border p-6">
              <h3 className="font-semibold mb-2">Photo Verification</h3>
              <p className="text-sm text-muted-foreground">
                Upload photos with EXIF data to automatically verify location and time.
              </p>
            </Card>
            <Card className="border border-border p-6">
              <h3 className="font-semibold mb-2">Auto-Detection</h3>
              <p className="text-sm text-muted-foreground">
                AI-powered system helps categorize issues and detects duplicates.
              </p>
            </Card>
            <Card className="border border-border p-6">
              <h3 className="font-semibold mb-2">Priority Scoring</h3>
              <p className="text-sm text-muted-foreground">
                Automatic severity assessment based on issue type and impact.
              </p>
            </Card>
            <Card className="border border-border p-6">
              <h3 className="font-semibold mb-2">Duplicate Detection</h3>
              <p className="text-sm text-muted-foreground">
                System prevents duplicate reports and merges similar issues.
              </p>
            </Card>
            <Card className="border border-border p-6">
              <h3 className="font-semibold mb-2">Quick Submit</h3>
              <p className="text-sm text-muted-foreground">
                Submit reports in under 2 minutes with our streamlined interface.
              </p>
            </Card>
            <Card className="border border-border p-6">
              <h3 className="font-semibold mb-2">Review Drafts</h3>
              <p className="text-sm text-muted-foreground">
                Save drafts and submit later or share with community before posting.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Supported Categories */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Report Categories</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {['Pothole', 'Broken Light', 'Trash/Litter', 'Graffiti', 'Trees/Vegetation', 'Water Leak', 'Sidewalk Damage', 'Other'].map((cat) => (
              <Card key={cat} className="border border-border p-4 text-center">
                <p className="font-medium">{cat}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Report?</h2>
          <p className="text-muted-foreground mb-6">
            Help make your city better by reporting issues
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/report">
              <Button className="bg-primary hover:bg-primary/90">Submit a Report</Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline">View Map</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
