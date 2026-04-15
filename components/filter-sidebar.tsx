'use client';

import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { IssueStatus, IssueSeverity, IssueCategory } from '@/types';
import { Search, X } from 'lucide-react';

export function FilterSidebar() {
  const filters = useAppStore((state) => state.filters);
  const setFilters = useAppStore((state) => state.setFilters);

  const statuses: IssueStatus[] = ['open', 'in_progress', 'resolved', 'closed'];
  const severities: IssueSeverity[] = ['low', 'medium', 'high', 'critical'];
  const categories: IssueCategory[] = ['roads', 'utilities', 'safety', 'environment', 'other'];

  const handleStatusChange = (status: IssueStatus) => {
    if (filters.status === status) {
      setFilters({ status: undefined });
    } else {
      setFilters({ status });
    }
  };

  const handleSeverityChange = (severity: IssueSeverity) => {
    if (filters.severity === severity) {
      setFilters({ severity: undefined });
    } else {
      setFilters({ severity });
    }
  };

  const handleCategoryChange = (category: IssueCategory) => {
    if (filters.category === category) {
      setFilters({ category: undefined });
    } else {
      setFilters({ category });
    }
  };

  const clearFilters = () => {
    setFilters({ status: undefined, severity: undefined, category: undefined, searchTerm: undefined });
  };

  return (
    <div className="w-full lg:w-64 space-y-4">
      {/* Search */}
      <Card className="border border-border p-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search issues..."
            value={filters.searchTerm || ''}
            onChange={(e) => setFilters({ searchTerm: e.target.value })}
            className="pl-10"
          />
        </div>
      </Card>

      {/* Status Filter */}
      <Card className="border border-border p-4">
        <h3 className="font-semibold mb-3">Status</h3>
        <div className="space-y-2">
          {statuses.map((status) => (
            <label key={status} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.status === status}
                onChange={() => handleStatusChange(status)}
                className="w-4 h-4"
              />
              <span className="text-sm capitalize">{status.replace('_', ' ')}</span>
            </label>
          ))}
        </div>
      </Card>

      {/* Severity Filter */}
      <Card className="border border-border p-4">
        <h3 className="font-semibold mb-3">Severity</h3>
        <div className="space-y-2">
          {severities.map((severity) => (
            <label key={severity} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.severity === severity}
                onChange={() => handleSeverityChange(severity)}
                className="w-4 h-4"
              />
              <span className="text-sm capitalize">{severity}</span>
            </label>
          ))}
        </div>
      </Card>

      {/* Category Filter */}
      <Card className="border border-border p-4">
        <h3 className="font-semibold mb-3">Category</h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <label key={category} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.category === category}
                onChange={() => handleCategoryChange(category)}
                className="w-4 h-4"
              />
              <span className="text-sm capitalize">{category}</span>
            </label>
          ))}
        </div>
      </Card>

      {/* Clear Filters */}
      {(filters.searchTerm || filters.status || filters.severity || filters.category) && (
        <Button
          variant="outline"
          size="sm"
          className="w-full"
          onClick={clearFilters}
        >
          <X className="h-4 w-4 mr-2" />
          Clear Filters
        </Button>
      )}
    </div>
  );
}
