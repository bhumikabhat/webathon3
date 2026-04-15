'use client';

import { useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { AppHeader } from '@/components/app-header';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { IssueStatus, IssueSeverity } from '@/types';
import { MapPin, AlertTriangle, Clock, User, MessageCircle, ArrowLeft, ImageIcon } from 'lucide-react';
import Image from 'next/image';

interface IssueDetailsPageProps {
  params: Promise<{ id: string }>;
}

export default function IssueDetailsPage({ params }: IssueDetailsPageProps) {
  const { id } = use(params);
  const router = useRouter();
  const issues = useAppStore((state) => state.issues);
  const currentUser = useAppStore((state) => state.currentUser);
  const updateIssue = useAppStore((state) => state.updateIssue);
  
  const issue = issues.find((i) => i.id === id);
  const [newComment, setNewComment] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showStatusUpdate, setShowStatusUpdate] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [newStatus, setNewStatus] = useState<IssueStatus>(issue?.status || 'open');

  if (!issue) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <AppHeader />
        <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
          <Button variant="outline" onClick={() => router.back()} className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Go Back
          </Button>
          <Card className="border border-border p-8 text-center">
            <p className="text-lg text-muted-foreground">Issue not found</p>
          </Card>
        </main>
      </div>
    );
  }

  const severityColors: Record<IssueSeverity, string> = {
    low: 'bg-blue-100 text-blue-800 dark:bg-blue-900',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900',
    high: 'bg-orange-100 text-orange-800 dark:bg-orange-900',
    critical: 'bg-red-100 text-red-800 dark:bg-red-900',
  };

  const statusColors: Record<IssueStatus, string> = {
    open: 'bg-orange-100 text-orange-800 dark:bg-orange-900',
    in_progress: 'bg-blue-100 text-blue-800 dark:bg-blue-900',
    resolved: 'bg-green-100 text-green-800 dark:bg-green-900',
    closed: 'bg-gray-100 text-gray-800 dark:bg-gray-900',
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !currentUser) return;

    setIsLoading(true);
    setTimeout(() => {
      // Add comment to issue
      const updatedComments = [
        ...issue.comments,
        {
          id: `comment-${Date.now()}`,
          text: newComment,
          author: currentUser,
          createdAt: new Date(),
        },
      ];
      updateIssue(issue.id, { comments: updatedComments });
      setNewComment('');
      setIsLoading(false);
    }, 300);
  };

  const handleStatusUpdate = () => {
    updateIssue(issue.id, { status: newStatus });
    setShowStatusUpdate(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AppHeader />

      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <Button variant="outline" onClick={() => router.back()} className="mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Go Back
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Issue Title and Status */}
            <Card className="border border-border p-6">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold">{issue.title}</h1>
                  <p className="text-muted-foreground mt-2">{issue.description}</p>
                </div>
                <div className="flex gap-2">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                      severityColors[issue.severity]
                    }`}
                  >
                    {issue.severity}
                  </span>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                      statusColors[issue.status]
                    }`}
                  >
                    {issue.status.replace('_', ' ')}
                  </span>
                </div>
              </div>

              {/* Issue Metadata */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                <div className="flex gap-3">
                  <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">Location</p>
                    <p className="font-medium">{issue.address}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <AlertTriangle className="h-5 w-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">Category</p>
                    <p className="font-medium capitalize">{issue.category}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <User className="h-5 w-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">Reported By</p>
                    <p className="font-medium">{issue.reportedBy.name}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Clock className="h-5 w-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">Reported</p>
                    <p className="font-medium">
                      {new Date(issue.reportedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>

              {/* Images Section */}
              {issue.images && issue.images.length > 0 && (
                <div className="pt-4 border-t border-border">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <ImageIcon className="h-5 w-5" />
                    Photos ({issue.images.length})
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {issue.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(image)}
                        className="relative aspect-square rounded-lg overflow-hidden border border-border hover:border-primary transition-colors cursor-pointer"
                      >
                        <Image
                          src={image}
                          alt={`Issue photo ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </Card>

            {/* Comments Section */}
            <Card className="border border-border p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                Comments ({issue.comments.length})
              </h2>

              {/* Comments List */}
              <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                {issue.comments.length === 0 ? (
                  <p className="text-muted-foreground text-sm">No comments yet</p>
                ) : (
                  issue.comments.map((comment) => (
                    <div key={comment.id} className="border border-border rounded-lg p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-medium">{comment.author.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(comment.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <p className="mt-2 text-sm">{comment.text}</p>
                    </div>
                  ))
                )}
              </div>

              {/* Add Comment Form */}
              <form onSubmit={handleAddComment} className="border-t border-border pt-4">
                <div className="space-y-3">
                  <textarea
                    placeholder="Add a comment..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    disabled={isLoading}
                    rows={3}
                    className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <Button
                    type="submit"
                    disabled={isLoading || !newComment.trim()}
                    className="bg-primary hover:bg-primary/90"
                  >
                    {isLoading ? 'Adding...' : 'Add Comment'}
                  </Button>
                </div>
              </form>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Status Update (Admin Only) */}
            {currentUser?.role === 'admin' && (
              <Card className="border border-border p-6 bg-primary/5">
                <h3 className="font-semibold mb-4">Update Status</h3>
                
                {!showStatusUpdate ? (
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => setShowStatusUpdate(true)}
                  >
                    Change Status
                  </Button>
                ) : (
                  <div className="space-y-3">
                    <select
                      value={newStatus}
                      onChange={(e) => setNewStatus(e.target.value as IssueStatus)}
                      className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="open">Open</option>
                      <option value="in_progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                      <option value="closed">Closed</option>
                    </select>
                    <div className="flex gap-2">
                      <Button
                        onClick={handleStatusUpdate}
                        className="flex-1 bg-primary hover:bg-primary/90"
                      >
                        Save
                      </Button>
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => setShowStatusUpdate(false)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
              </Card>
            )}

            {/* Issue Info Card */}
            <Card className="border border-border p-6">
              <h3 className="font-semibold mb-4">Details</h3>
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="text-muted-foreground">Coordinates</dt>
                  <dd className="font-medium mt-1">
                    {issue.location.latitude.toFixed(4)}, {issue.location.longitude.toFixed(4)}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Created</dt>
                  <dd className="font-medium mt-1">
                    {new Date(issue.reportedAt).toLocaleDateString()}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Updated</dt>
                  <dd className="font-medium mt-1">
                    {new Date(issue.updatedAt).toLocaleDateString()}
                  </dd>
                </div>
                {issue.resolvedAt && (
                  <div>
                    <dt className="text-muted-foreground">Resolved</dt>
                    <dd className="font-medium mt-1">
                      {new Date(issue.resolvedAt).toLocaleDateString()}
                    </dd>
                  </div>
                )}
              </dl>
            </Card>

            {/* Share Card */}
            <Card className="border border-border p-6">
              <h3 className="font-semibold mb-4">Share</h3>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                }}
              >
                Copy Link
              </Button>
            </Card>
          </div>
        </div>
      </main>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh] w-full h-full">
            <Image
              src={selectedImage}
              alt="Full size image"
              fill
              className="object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 p-2 bg-background/80 rounded-full hover:bg-background transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
