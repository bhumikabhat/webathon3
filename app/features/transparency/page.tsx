'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Eye, TrendingUp, DollarSign, Clock, FileText, BarChart3 } from 'lucide-react';

export default function TransparencyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4 text-primary hover:text-primary/80">
            <Eye className="h-4 w-4" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold">Transparency in Action</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            See how your tax dollars are being used to improve your city
          </p>
        </div>
      </header>

      {/* Why Transparency Matters */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Why Transparency Matters</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Card className="border border-border p-6">
              <div className="flex items-start gap-4">
                <Eye className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2">Build Trust</h3>
                  <p className="text-sm text-muted-foreground">
                    Accountability and openness create trust between citizens and government
                  </p>
                </div>
              </div>
            </Card>
            <Card className="border border-border p-6">
              <div className="flex items-start gap-4">
                <TrendingUp className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2">Track Progress</h3>
                  <p className="text-sm text-muted-foreground">
                    Follow how issues progress from report to resolution with real data
                  </p>
                </div>
              </div>
            </Card>
            <Card className="border border-border p-6">
              <div className="flex items-start gap-4">
                <DollarSign className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2">Budget Visibility</h3>
                  <p className="text-sm text-muted-foreground">
                    See how much is spent on different categories of city improvements
                  </p>
                </div>
              </div>
            </Card>
            <Card className="border border-border p-6">
              <div className="flex items-start gap-4">
                <FileText className="h-6 w-6 text-blue-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2">Public Documents</h3>
                  <p className="text-sm text-muted-foreground">
                    Access action plans, budgets, and progress reports from city officials
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Data Available */}
      <section className="border-y border-border bg-card py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">What Data Can You Access?</h2>
          <div className="space-y-6">
            {[
              {
                icon: Clock,
                title: 'Resolution Times',
                desc: 'Average time to resolve issues by category and neighborhood',
              },
              {
                icon: DollarSign,
                title: 'Budget Allocation',
                desc: 'Breakdown of how funds are distributed across departments and projects',
              },
              {
                icon: BarChart3,
                title: 'Performance Metrics',
                desc: 'Key performance indicators for different city services',
              },
              {
                icon: TrendingUp,
                title: 'Trend Analysis',
                desc: 'Historical data showing how issue rates change over time',
              },
              {
                icon: FileText,
                title: 'Action Plans',
                desc: 'Official response plans and timelines for major issues',
              },
              {
                icon: Eye,
                title: 'Status Updates',
                desc: 'Detailed progress reports on major city initiatives',
              },
            ].map((data, idx) => {
              const Icon = data.icon;
              return (
                <Card key={idx} className="border border-border p-6">
                  <div className="flex items-start gap-4">
                    <Icon className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h3 className="font-semibold mb-2">{data.title}</h3>
                      <p className="text-sm text-muted-foreground">{data.desc}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Budget Visualization */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Annual Budget Breakdown 2024</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { category: 'Road Maintenance', amount: '$2.4M', percentage: 35 },
              { category: 'Street Lighting', amount: '$1.2M', percentage: 17 },
              { category: 'Parks & Cleanup', amount: '$1.8M', percentage: 26 },
              { category: 'Graffiti Removal', amount: '$900k', percentage: 13 },
              { category: 'Public Safety', amount: '$600k', percentage: 9 },
            ].map((item, idx) => (
              <Card key={idx} className="border border-border p-6">
                <h3 className="font-semibold text-sm">{item.category}</h3>
                <p className="text-2xl font-bold text-primary mt-2">{item.amount}</p>
                <div className="mt-4 w-full bg-border h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-primary h-full rounded-full"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-2">{item.percentage}% of budget</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Official Accountability */}
      <section className="border-t border-border py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Official Accountability</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Card className="border border-border p-6">
              <h3 className="font-semibold mb-4">Department Response Times</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Public Works</span>
                    <span className="font-semibold">2.1 days</span>
                  </div>
                  <div className="w-full bg-border h-2 rounded-full overflow-hidden">
                    <div className="bg-primary h-full rounded-full" style={{ width: '95%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Parks Department</span>
                    <span className="font-semibold">4.3 days</span>
                  </div>
                  <div className="w-full bg-border h-2 rounded-full overflow-hidden">
                    <div className="bg-accent h-full rounded-full" style={{ width: '85%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Street Services</span>
                    <span className="font-semibold">1.8 days</span>
                  </div>
                  <div className="w-full bg-border h-2 rounded-full overflow-hidden">
                    <div className="bg-green-500 h-full rounded-full" style={{ width: '100%' }} />
                  </div>
                </div>
              </div>
            </Card>

            <Card className="border border-border p-6">
              <h3 className="font-semibold mb-4">Resolution Rate by Category</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Potholes</span>
                    <span className="font-semibold">92%</span>
                  </div>
                  <div className="w-full bg-border h-2 rounded-full overflow-hidden">
                    <div className="bg-primary h-full rounded-full" style={{ width: '92%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Street Lights</span>
                    <span className="font-semibold">87%</span>
                  </div>
                  <div className="w-full bg-border h-2 rounded-full overflow-hidden">
                    <div className="bg-accent h-full rounded-full" style={{ width: '87%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Trash Removal</span>
                    <span className="font-semibold">95%</span>
                  </div>
                  <div className="w-full bg-border h-2 rounded-full overflow-hidden">
                    <div className="bg-green-500 h-full rounded-full" style={{ width: '95%' }} />
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Demand Transparency</h2>
          <p className="text-muted-foreground mb-6">
            Use CityHub to track how your city is performing
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/dashboard">
              <Button className="bg-primary hover:bg-primary/90">View Public Data</Button>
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
