'use client';

import { create } from 'zustand';
import { Issue, User, FilterOptions } from '@/types';
import { mockIssues, mockUsers } from './mock-data';

interface AppState {
  // Auth state
  currentUser: User | null;
  isAuthenticated: boolean;

  // Issues state
  issues: Issue[];
  selectedIssue: Issue | null;
  filteredIssues: Issue[];
  filters: FilterOptions;

  // UI state
  isDarkMode: boolean;
  mapZoom: number;
  mapCenter: { latitude: number; longitude: number };

  // Auth actions
  login: (email: string, password: string) => void;
  logout: () => void;

  // Issue actions
  setIssues: (issues: Issue[]) => void;
  selectIssue: (issue: Issue | null) => void;
  updateIssue: (id: string, updates: Partial<Issue>) => void;
  addIssue: (issue: Issue) => void;
  deleteIssue: (id: string) => void;

  // Filter actions
  setFilters: (filters: FilterOptions) => void;
  applyFilters: () => void;

  // UI actions
  toggleDarkMode: () => void;
  setMapZoom: (zoom: number) => void;
  setMapCenter: (center: { latitude: number; longitude: number }) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  // Initial state
  currentUser: mockUsers[0],
  isAuthenticated: true,
  issues: mockIssues,
  selectedIssue: null,
  filteredIssues: mockIssues,
  filters: {},
  isDarkMode: false,
  mapZoom: 12,
  mapCenter: { latitude: 40.7128, longitude: -74.006 },

  // Auth actions
  login: (email: string, password: string) => {
    const user = mockUsers.find((u) => u.email === email);
    if (user) {
      set({ currentUser: user, isAuthenticated: true });
    }
  },

  logout: () => {
    set({ currentUser: null, isAuthenticated: false, selectedIssue: null });
  },

  // Issue actions
  setIssues: (issues) => {
    set({ issues });
    get().applyFilters();
  },

  selectIssue: (issue) => {
    set({ selectedIssue: issue });
  },

  updateIssue: (id, updates) => {
    const issues = get().issues.map((issue) =>
      issue.id === id
        ? { ...issue, ...updates, updatedAt: new Date() }
        : issue
    );
    set({ issues });
    if (get().selectedIssue?.id === id) {
      set({ selectedIssue: { ...get().selectedIssue!, ...updates } });
    }
    get().applyFilters();
  },

  addIssue: (issue) => {
    const issues = [...get().issues, issue];
    set({ issues });
    get().applyFilters();
  },

  deleteIssue: (id) => {
    const issues = get().issues.filter((issue) => issue.id !== id);
    set({ issues });
    if (get().selectedIssue?.id === id) {
      set({ selectedIssue: null });
    }
    get().applyFilters();
  },

  // Filter actions
  setFilters: (filters) => {
    set({ filters: { ...get().filters, ...filters } });
    get().applyFilters();
  },

  applyFilters: () => {
    const { issues, filters } = get();
    let filtered = [...issues];

    if (filters.status) {
      filtered = filtered.filter((issue) => issue.status === filters.status);
    }

    if (filters.severity) {
      filtered = filtered.filter((issue) => issue.severity === filters.severity);
    }

    if (filters.category) {
      filtered = filtered.filter((issue) => issue.category === filters.category);
    }

    if (filters.searchTerm) {
      const term = filters.searchTerm.toLowerCase();
      filtered = filtered.filter(
        (issue) =>
          issue.title.toLowerCase().includes(term) ||
          issue.description.toLowerCase().includes(term) ||
          issue.address.toLowerCase().includes(term)
      );
    }

    set({ filteredIssues: filtered });
  },

  // UI actions
  toggleDarkMode: () => {
    set((state) => ({ isDarkMode: !state.isDarkMode }));
  },

  setMapZoom: (zoom) => {
    set({ mapZoom: zoom });
  },

  setMapCenter: (center) => {
    set({ mapCenter: center });
  },
}));
