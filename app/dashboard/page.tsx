'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { AppHeader } from '@/components/app-header';
import { FilterSidebar } from '@/components/filter-sidebar';
import { IssueList } from '@/components/issue-list';
import { IssueMap } from '@/components/issue-map';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Plus, TrendingUp } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const isAuthenticated = useAppStore((state) => state.isAuthenticated);
  const filteredIssues = useAppStore((state) => state.filteredIssues);
  const selectedIssue = useAppStore((state) => state.selectedIssue);
  const selectIssue = useAppStore((state) => state.selectIssue);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return null;
  }

  // Calculate statistics
  const stats = {
    total: filteredIssues.length,
    open: filteredIssues.filter((i) => i.status === 'open').length,
    inProgress: filteredIssues.filter((i) => i.status === 'in_progress').length,
    resolved: filteredIssues.filter((i) => i.status === 'resolved').length,
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AppHeader />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">City Issues Dashboard</h1>
            <p className="mt-2 text-muted-foreground">
              Monitor and manage reported city issues
            </p>
          </div>
          <Link href="/report">
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="h-4 w-4 mr-2" />
              Report Issue
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card className="border border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Issues</p>
                <p className="text-2xl font-bold mt-1">{stats.total}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-primary opacity-50" />
            </div>
          </Card>

          <Card className="border border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Open</p>
                <p className="text-2xl font-bold text-orange-600 mt-1">{stats.open}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900" />
            </div>
          </Card>

          <Card className="border border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">In Progress</p>
                <p className="text-2xl font-bold text-blue-600 mt-1">{stats.inProgress}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900" />
            </div>
          </Card>

          <Card className="border border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Resolved</p>
                <p className="text-2xl font-bold text-green-600 mt-1">{stats.resolved}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900" />
            </div>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <FilterSidebar />
          </div>

          {/* Map and Issue Details */}
          <div className="lg:col-span-3 space-y-6">
            {/* Map */}
            <Card className="border border-border p-4">
              <div className="h-96 rounded-lg overflow-hidden">
                <IssueMap
                  issues={filteredIssues}
                  selectedId={selectedIssue?.id}
                  onSelectIssue={selectIssue}
                />
              </div>
            </Card>

            {/* Two Column Layout for List and Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Issues List */}
              <Card className="border border-border p-4">
                <h2 className="text-lg font-semibold mb-4">
                  Issues ({filteredIssues.length})
                </h2>
                <IssueList
                  issues={filteredIssues}
                  onSelectIssue={selectIssue}
                  selectedId={selectedIssue?.id}
                />
              </Card>

              {/* Issue Details */}
              {selectedIssue && (
                <Card className="border border-border p-4">
                  <Link href={`/issues/${selectedIssue.id}`}>
                    <Button variant="outline" className="w-full mb-4">
                      View Full Details
                    </Button>
                  </Link>

                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-lg">{selectedIssue.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {selectedIssue.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Status</p>
                        <p className="font-medium capitalize">
                          {selectedIssue.status.replace('_', ' ')}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Severity</p>
                        <p className="font-medium capitalize">{selectedIssue.severity}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Category</p>
                        <p className="font-medium capitalize">{selectedIssue.category}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Location</p>
                        <p className="font-medium">{selectedIssue.address}</p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border">
                      <p className="text-sm text-muted-foreground">
                        Reported by {selectedIssue.reportedBy.name}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(selectedIssue.reportedAt).toLocaleDateString()}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">
                        Comments ({selectedIssue.comments.length})
                      </p>
                      {selectedIssue.comments.length === 0 ? (
                        <p className="text-xs text-muted-foreground">No comments yet</p>
                      ) : (
                        <div className="space-y-2 max-h-32 overflow-y-auto">
                          {selectedIssue.comments.map((comment) => (
                            <div
                              key={comment.id}
                              className="text-xs p-2 bg-muted/30 rounded"
                            >
                              <p className="font-medium">{comment.author.name}</p>
                              <p className="text-muted-foreground">{comment.text}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
