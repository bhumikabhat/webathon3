'use client';

import { Issue, IssueSeverity } from '@/types';
import { useRef, useEffect, useState } from 'react';
import { AlertTriangle } from 'lucide-react';

const severityRadius: Record<IssueSeverity, number> = {
  low: 6,
  medium: 8,
  high: 10,
  critical: 12,
};

const severityColor: Record<IssueSeverity, string> = {
  low: '#3b82f6', // blue
  medium: '#eab308', // yellow
  high: '#f97316', // orange
  critical: '#ef4444', // red
};

interface IssueMapProps {
  issues: Issue[];
  selectedId?: string;
  onSelectIssue: (issue: Issue) => void;
}

export function IssueMap({ issues, selectedId, onSelectIssue }: IssueMapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const mapBounds = {
    minLat: 40.71,
    maxLat: 40.72,
    minLon: -74.012,
    maxLon: -74.006,
  };

  const pixelToCoords = (x: number, y: number, width: number, height: number) => {
    const lon =
      mapBounds.minLon + ((x / width) * (mapBounds.maxLon - mapBounds.minLon));
    const lat =
      mapBounds.maxLat - ((y / height) * (mapBounds.maxLat - mapBounds.minLat));
    return { lat, lon };
  };

  const coordsToPixel = (
    lat: number,
    lon: number,
    width: number,
    height: number
  ) => {
    const x =
      ((lon - mapBounds.minLon) / (mapBounds.maxLon - mapBounds.minLon)) * width;
    const y =
      ((mapBounds.maxLat - lat) / (mapBounds.maxLat - mapBounds.minLat)) *
      height;
    return { x, y };
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const width = canvas.width;
    const height = canvas.height;

    // Draw background
    ctx.fillStyle = '#f5f5f5';
    ctx.fillRect(0, 0, width, height);

    // Draw grid
    ctx.strokeStyle = '#e5e5e5';
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 50) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 50) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Draw border
    ctx.strokeStyle = '#d4d4d8';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, width, height);

    // Draw issues
    issues.forEach((issue) => {
      const { x, y } = coordsToPixel(
        issue.location.latitude,
        issue.location.longitude,
        width,
        height
      );

      const radius = severityRadius[issue.severity];
      const isSelected = selectedId === issue.id;
      const isHovered = hoveredId === issue.id;

      // Draw circle
      ctx.fillStyle = severityColor[issue.severity];
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();

      // Draw border if selected or hovered
      if (isSelected || isHovered) {
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, radius + 2, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw inner dot
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(x, y, radius / 2, 0, Math.PI * 2);
      ctx.fill();
    });
  }, [issues, selectedId, hoveredId]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Check which issue was clicked
    for (const issue of issues) {
      const { x: issueX, y: issueY } = coordsToPixel(
        issue.location.latitude,
        issue.location.longitude,
        canvas.width,
        canvas.height
      );

      const distance = Math.sqrt((x - issueX) ** 2 + (y - issueY) ** 2);
      if (distance <= severityRadius[issue.severity] + 5) {
        onSelectIssue(issue);
        return;
      }
    }
  };

  const handleCanvasMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Check which issue is hovered
    for (const issue of issues) {
      const { x: issueX, y: issueY } = coordsToPixel(
        issue.location.latitude,
        issue.location.longitude,
        canvas.width,
        canvas.height
      );

      const distance = Math.sqrt((x - issueX) ** 2 + (y - issueY) ** 2);
      if (distance <= severityRadius[issue.severity] + 5) {
        setHoveredId(issue.id);
        canvas.style.cursor = 'pointer';
        return;
      }
    }

    setHoveredId(null);
    canvas.style.cursor = 'default';
  };

  if (issues.length === 0) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-muted/30 rounded-lg">
        <AlertTriangle className="h-12 w-12 text-muted-foreground mb-4" />
        <p className="text-muted-foreground">No issues to display on the map</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full rounded-lg overflow-hidden border border-border">
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        onMouseMove={handleCanvasMove}
        onMouseLeave={() => setHoveredId(null)}
        className="w-full h-full block bg-white dark:bg-slate-950"
      />
      
      {/* Map legend */}
      <div className="absolute bottom-4 left-4 bg-white dark:bg-slate-900 rounded-lg border border-border p-3 text-xs">
        <div className="font-semibold mb-2">Severity</div>
        <div className="space-y-1">
          {(['low', 'medium', 'high', 'critical'] as IssueSeverity[]).map((level) => (
            <div key={level} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: severityColor[level] }}
              />
              <span className="capitalize">{level}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
