'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { AppHeader } from '@/components/app-header';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  TrendingUp,
  Users,
  Map,
  BarChart3,
  ArrowRight,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const router = useRouter();
  const currentUser = useAppStore((state) => state.currentUser);
  const issues = useAppStore((state) => state.issues);
  const [sortBy, setSortBy] = useState('updatedAt');

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'admin') {
      router.push('/dashboard');
    }
  }, [currentUser, router]);

  if (!currentUser || currentUser.role !== 'admin') {
    return null;
  }

  // Calculate statistics
  const stats = {
    total: issues.length,
    open: issues.filter((i) => i.status === 'open').length,
    inProgress: issues.filter((i) => i.status === 'in_progress').length,
    resolved: issues.filter((i) => i.status === 'resolved').length,
    critical: issues.filter((i) => i.severity === 'critical').length,
    averageResolutionTime: '3.2 days',
  };

  // Get highest severity issues
  const highPriorityIssues = issues
    .filter((i) => i.severity === 'critical' || i.severity === 'high')
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 5);

  // Get unresolved issues
  const unresolvedIssues = issues
    .filter((i) => i.status !== 'resolved' && i.status !== 'closed')
    .sort((a, b) => {
      if (sortBy === 'severity') {
        const severityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
        return severityOrder[a.severity] - severityOrder[b.severity];
      }
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });

  const statusColors: Record<string, string> = {
    open: 'bg-orange-100 text-orange-800 dark:bg-orange-900',
    in_progress: 'bg-blue-100 text-blue-800 dark:bg-blue-900',
    resolved: 'bg-green-100 text-green-800 dark:bg-green-900',
    closed: 'bg-gray-100 text-gray-800 dark:bg-gray-900',
  };

  const severityColors: Record<string, string> = {
    critical: 'bg-red-100 text-red-800 dark:bg-red-900',
    high: 'bg-orange-100 text-orange-800 dark:bg-orange-900',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900',
    low: 'bg-blue-100 text-blue-800 dark:bg-blue-900',
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AppHeader />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Administration Dashboard</h1>
          <p className="mt-2 text-muted-foreground">
            Monitor and manage all city issues
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card className="border border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Issues</p>
                <p className="text-3xl font-bold mt-1">{stats.total}</p>
                <p className="text-xs text-muted-foreground mt-1">All time</p>
              </div>
              <TrendingUp className="h-8 w-8 text-primary opacity-30" />
            </div>
          </Card>

          <Card className="border border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Open Issues</p>
                <p className="text-3xl font-bold mt-1 text-orange-600">{stats.open}</p>
                <p className="text-xs text-muted-foreground mt-1">Need attention</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-orange-600 opacity-30" />
            </div>
          </Card>

          <Card className="border border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">In Progress</p>
                <p className="text-3xl font-bold mt-1 text-blue-600">{stats.inProgress}</p>
                <p className="text-xs text-muted-foreground mt-1">Being worked on</p>
              </div>
              <Clock className="h-8 w-8 text-blue-600 opacity-30" />
            </div>
          </Card>

          <Card className="border border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Resolved</p>
                <p className="text-3xl font-bold mt-1 text-green-600">{stats.resolved}</p>
                <p className="text-xs text-muted-foreground mt-1">Completed</p>
              </div>
              <CheckCircle2 className="h-8 w-8 text-green-600 opacity-30" />
            </div>
          </Card>
        </div>

        {/* Analytics Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Critical Issues Summary */}
          <Card className="border border-border p-6 bg-red-50 dark:bg-red-950/20">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Critical Issues</h2>
              <AlertTriangle className="h-5 w-5 text-red-600" />
            </div>
            <p className="text-3xl font-bold text-red-600">{stats.critical}</p>
            <p className="text-sm text-muted-foreground mt-2">
              Require immediate action
            </p>
          </Card>

          {/* Performance Metrics */}
          <Card className="border border-border p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Performance</h2>
              <BarChart3 className="h-5 w-5 text-primary" />
            </div>
            <p className="text-xs text-muted-foreground mb-3">Avg Resolution Time</p>
            <p className="text-3xl font-bold">{stats.averageResolutionTime}</p>
          </Card>
        </div>

        {/* High Priority Issues */}
        <Card className="border border-border p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">High Priority Issues</h2>
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                View All <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>

          {highPriorityIssues.length === 0 ? (
            <p className="text-muted-foreground text-sm py-4">No high priority issues</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4">Title</th>
                    <th className="text-left py-3 px-4">Severity</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Location</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {highPriorityIssues.map((issue) => (
                    <tr key={issue.id} className="border-b border-border hover:bg-muted/30">
                      <td className="py-4 px-4 font-medium">{issue.title}</td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                            severityColors[issue.severity]
                          }`}
                        >
                          {issue.severity}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                            statusColors[issue.status]
                          }`}
                        >
                          {issue.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-muted-foreground truncate">
                        {issue.address}
                      </td>
                      <td className="py-4 px-4">
                        <Link href={`/issues/${issue.id}`}>
                          <Button variant="ghost" size="sm">
                            Review
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        {/* All Unresolved Issues */}
        <Card className="border border-border p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Unresolved Issues</h2>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-1 border border-border rounded text-sm bg-input"
            >
              <option value="updatedAt">Latest First</option>
              <option value="severity">By Severity</option>
            </select>
          </div>

          {unresolvedIssues.length === 0 ? (
            <p className="text-muted-foreground text-sm py-4">No unresolved issues</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4">Title</th>
                    <th className="text-left py-3 px-4">Category</th>
                    <th className="text-left py-3 px-4">Severity</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Reporter</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {unresolvedIssues.slice(0, 10).map((issue) => (
                    <tr key={issue.id} className="border-b border-border hover:bg-muted/30">
                      <td className="py-4 px-4 font-medium line-clamp-1">{issue.title}</td>
                      <td className="py-4 px-4 capitalize text-muted-foreground">
                        {issue.category}
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                            severityColors[issue.severity]
                          }`}
                        >
                          {issue.severity}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                            statusColors[issue.status]
                          }`}
                        >
                          {issue.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-muted-foreground">
                        {issue.reportedBy.name}
                      </td>
                      <td className="py-4 px-4">
                        <Link href={`/issues/${issue.id}`}>
                          <Button variant="ghost" size="sm">
                            Edit
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </main>
    </div>
  );
}
