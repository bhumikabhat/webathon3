'use client';

import { Issue, IssueSeverity } from '@/types';
import { Card } from '@/components/ui/card';
import { MapPin, AlertTriangle, Clock } from 'lucide-react';

const severityColors: Record<IssueSeverity, string> = {
  low: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  high: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  critical: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
};

const statusColors: Record<string, string> = {
  open: 'text-orange-600 dark:text-orange-400',
  in_progress: 'text-blue-600 dark:text-blue-400',
  resolved: 'text-green-600 dark:text-green-400',
  closed: 'text-gray-600 dark:text-gray-400',
};

interface IssueListProps {
  issues: Issue[];
  onSelectIssue: (issue: Issue) => void;
  selectedId?: string;
}

export function IssueList({ issues, onSelectIssue, selectedId }: IssueListProps) {
  if (issues.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <AlertTriangle className="h-12 w-12 text-muted-foreground mb-4" />
        <p className="text-muted-foreground">No issues found</p>
      </div>
    );
  }

  return (
    <div className="space-y-3 max-h-96 overflow-y-auto">
      {issues.map((issue) => (
        <Card
          key={issue.id}
          className={`p-4 cursor-pointer border transition-all hover:shadow-md ${
            selectedId === issue.id
              ? 'border-primary bg-primary/5'
              : 'border-border hover:border-primary/50'
          }`}
          onClick={() => onSelectIssue(issue)}
        >
          <div className="space-y-2">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold line-clamp-2">{issue.title}</h3>
              <span
                className={`inline-block px-2 py-1 rounded text-xs font-medium whitespace-nowrap ${
                  severityColors[issue.severity]
                }`}
              >
                {issue.severity}
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span className="line-clamp-1">{issue.address}</span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className={`font-medium ${statusColors[issue.status]}`}>
                {issue.status.replace('_', ' ')}
              </span>
              <span className="text-muted-foreground">
                {issue.comments.length} {issue.comments.length === 1 ? 'comment' : 'comments'}
              </span>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
