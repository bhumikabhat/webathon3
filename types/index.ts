// User types
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'citizen' | 'admin';
  avatar?: string;
  createdAt: Date;
}

// Issue severity levels
export type IssueSeverity = 'low' | 'medium' | 'high' | 'critical';

// Issue status
export type IssueStatus = 'open' | 'in_progress' | 'resolved' | 'closed';

// Issue category
export type IssueCategory = 'roads' | 'utilities' | 'safety' | 'environment' | 'other';

// Coordinates type
export interface Coordinates {
  latitude: number;
  longitude: number;
}

// Issue type
export interface Issue {
  id: string;
  title: string;
  description: string;
  category: IssueCategory;
  severity: IssueSeverity;
  status: IssueStatus;
  location: Coordinates;
  address: string;
  reportedBy: User;
  reportedAt: Date;
  updatedAt: Date;
  resolvedAt?: Date;
  images?: string[];
  comments: Comment[];
  assignedTo?: User;
}

// Comment type
export interface Comment {
  id: string;
  text: string;
  author: User;
  createdAt: Date;
}

// Timeline event
export interface TimelineEvent {
  id: string;
  type: 'created' | 'status_changed' | 'comment_added' | 'assigned' | 'resolved';
  description: string;
  timestamp: Date;
  actor: User;
}

// Filter options
export interface FilterOptions {
  status?: IssueStatus;
  severity?: IssueSeverity;
  category?: IssueCategory;
  searchTerm?: string;
}
