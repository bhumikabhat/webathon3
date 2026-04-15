'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Users, MessageSquare, Heart, Share2, TrendingUp, Award } from 'lucide-react';

export default function CommunityDrivenPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4 text-primary hover:text-primary/80">
            <Users className="h-4 w-4" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold">Community Driven</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Comment on issues, support other reports, and engage with your community
          </p>
        </div>
      </header>

      {/* Community Impact */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Why Community Matters</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Card className="border border-border p-6">
              <div className="flex items-start gap-4">
                <Heart className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2">Support Issues You Care About</h3>
                  <p className="text-sm text-muted-foreground">
                    Like and comment on issues to show the city the problems that matter most to you
                  </p>
                </div>
              </div>
            </Card>
            <Card className="border border-border p-6">
              <div className="flex items-start gap-4">
                <MessageSquare className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2">Collaborative Discussion</h3>
                  <p className="text-sm text-muted-foreground">
                    Share insights, propose solutions, and learn from other community members
                  </p>
                </div>
              </div>
            </Card>
            <Card className="border border-border p-6">
              <div className="flex items-start gap-4">
                <TrendingUp className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2">Amplify Your Voice</h3>
                  <p className="text-sm text-muted-foreground">
                    Issues with more community engagement get faster attention from officials
                  </p>
                </div>
              </div>
            </Card>
            <Card className="border border-border p-6">
              <div className="flex items-start gap-4">
                <Share2 className="h-6 w-6 text-blue-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2">Share and Spread Awareness</h3>
                  <p className="text-sm text-muted-foreground">
                    Share issues with friends and neighbors to build awareness
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* How to Engage */}
      <section className="border-y border-border bg-card py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Ways to Engage</h2>
          <div className="space-y-6">
            {[
              {
                icon: Heart,
                title: 'Like & Support',
                desc: 'Click the heart icon to support issues and show they matter to you',
              },
              {
                icon: MessageSquare,
                title: 'Leave Comments',
                desc: 'Share your thoughts, experiences, or solutions in the comments section',
              },
              {
                icon: Share2,
                title: 'Share Issues',
                desc: 'Share issues on social media or with friends to increase visibility',
              },
              {
                icon: TrendingUp,
                title: 'Follow for Updates',
                desc: 'Subscribe to issues to get notified when there are status updates',
              },
              {
                icon: Award,
                title: 'Become a Contributor',
                desc: 'Post helpful photos, research, or information to support resolution',
              },
              {
                icon: Users,
                title: 'Build Coalitions',
                desc: 'Connect with neighbors and organize community action on issues',
              },
            ].map((way, idx) => {
              const Icon = way.icon;
              return (
                <Card key={idx} className="border border-border p-6">
                  <div className="flex items-start gap-4">
                    <Icon className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h3 className="font-semibold mb-2">{way.title}</h3>
                      <p className="text-sm text-muted-foreground">{way.desc}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Community Guidelines */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Community Guidelines</h2>
          <Card className="border border-border p-8">
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold flex-shrink-0">✓</span>
                <span className="text-sm">Be respectful and courteous to other community members</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold flex-shrink-0">✓</span>
                <span className="text-sm">Focus on constructive solutions rather than blame</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold flex-shrink-0">✓</span>
                <span className="text-sm">Share accurate information and verified facts</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold flex-shrink-0">✓</span>
                <span className="text-sm">No harassment, discrimination, or hate speech</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold flex-shrink-0">✓</span>
                <span className="text-sm">Avoid spam, self-promotion, and off-topic content</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold flex-shrink-0">✓</span>
                <span className="text-sm">Report inappropriate content to moderators</span>
              </li>
            </ul>
          </Card>
        </div>
      </section>

      {/* Community Stats */}
      <section className="border-t border-border py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Community Stats</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-4">
            <Card className="border border-border p-6 text-center">
              <p className="text-3xl font-bold text-primary">15.2k</p>
              <p className="text-sm text-muted-foreground mt-2">Active Members</p>
            </Card>
            <Card className="border border-border p-6 text-center">
              <p className="text-3xl font-bold text-accent">42.8k</p>
              <p className="text-sm text-muted-foreground mt-2">Total Comments</p>
            </Card>
            <Card className="border border-border p-6 text-center">
              <p className="text-3xl font-bold text-green-500">98.7k</p>
              <p className="text-sm text-muted-foreground mt-2">Likes Given</p>
            </Card>
            <Card className="border border-border p-6 text-center">
              <p className="text-3xl font-bold text-blue-500">2.3k</p>
              <p className="text-sm text-muted-foreground mt-2">Coalitions Formed</p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Join the Community</h2>
          <p className="text-muted-foreground mb-6">
            Connect with neighbors and make a real difference in your city
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/register">
              <Button className="bg-primary hover:bg-primary/90">Create Account</Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline">View Issues</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
