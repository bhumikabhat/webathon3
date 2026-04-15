'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { AppHeader } from '@/components/app-header';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Issue, IssueCategory, IssueSeverity } from '@/types';
import { MapPin, AlertCircle, Locate, Upload, X, ImageIcon } from 'lucide-react';
import Image from 'next/image';

export default function ReportIssuePage() {
  const router = useRouter();
  const isAuthenticated = useAppStore((state) => state.isAuthenticated);
  const currentUser = useAppStore((state) => state.currentUser);
  const addIssue = useAppStore((state) => state.addIssue);
  
  const [isLoading, setIsLoading] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [error, setError] = useState('');
  const [images, setImages] = useState<string[]>([]);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'other' as IssueCategory,
    severity: 'medium' as IssueSeverity,
    address: '',
    latitude: '',
    longitude: '',
  });

  if (!isAuthenticated || !currentUser) {
    router.push('/login');
    return null;
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError('');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const maxImages = 5;
    const maxSizeMB = 5;
    
    if (images.length + files.length > maxImages) {
      setError(`You can only upload up to ${maxImages} images`);
      return;
    }

    Array.from(files).forEach((file) => {
      if (file.size > maxSizeMB * 1024 * 1024) {
        setError(`Image ${file.name} is too large. Maximum size is ${maxSizeMB}MB`);
        return;
      }

      if (!file.type.startsWith('image/')) {
        setError(`File ${file.name} is not an image`);
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setImages((prev) => [...prev, result]);
      };
      reader.readAsDataURL(file);
    });

    // Reset input
    e.target.value = '';
  };

  const handleRemoveImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleFetchLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }

    setIsLocating(true);
    setError('');

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        
        setFormData((prev) => ({
          ...prev,
          latitude: latitude.toFixed(6),
          longitude: longitude.toFixed(6),
        }));

        // Attempt reverse geocoding
        try {
          const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
          let address = '';

          if (apiKey) {
            // Use Google Maps Geocoding API if key is available
            const response = await fetch(
              `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${apiKey}`
            );
            const data = await response.json();
            if (data.status === 'OK' && data.results[0]) {
              address = data.results[0].formatted_address;
            }
          } else {
            // Fallback to OpenStreetMap Nominatim (free, no API key required)
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`,
              {
                headers: {
                  'User-Agent': 'SmartCityApp/1.0',
                },
              }
            );
            const data = await response.json();
            if (data.display_name) {
              address = data.display_name;
            }
          }

          if (address) {
            setFormData((prev) => ({
              ...prev,
              address: address,
            }));
          }
        } catch {
          // Silently fail - user can enter address manually
        }

        setIsLocating(false);
      },
      (err) => {
        setIsLocating(false);
        switch (err.code) {
          case err.PERMISSION_DENIED:
            setError('Location access denied. Please enable location permissions.');
            break;
          case err.POSITION_UNAVAILABLE:
            setError('Location information is unavailable.');
            break;
          case err.TIMEOUT:
            setError('Location request timed out. Please try again.');
            break;
          default:
            setError('An error occurred while fetching location.');
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.title.trim()) {
      setError('Please enter a title');
      return;
    }

    if (!formData.description.trim()) {
      setError('Please enter a description');
      return;
    }

    if (!formData.address.trim()) {
      setError('Please enter an address');
      return;
    }

    if (!formData.latitude || !formData.longitude) {
      setError('Please enter valid coordinates');
      return;
    }

    const latitude = parseFloat(formData.latitude);
    const longitude = parseFloat(formData.longitude);

    if (isNaN(latitude) || isNaN(longitude)) {
      setError('Coordinates must be numbers');
      return;
    }

    setIsLoading(true);

    // Create new issue
    const newIssue: Issue = {
      id: `issue-${crypto.randomUUID().substring(0, 8)}`,
      title: formData.title,
      description: formData.description,
      category: formData.category,
      severity: formData.severity,
      status: 'open',
      location: { latitude, longitude },
      address: formData.address,
      reportedBy: currentUser,
      reportedAt: new Date(),
      updatedAt: new Date(),
      comments: [],
      images: images.length > 0 ? images : undefined,
    };

    try {
      addIssue(newIssue);
      setIsLoading(false);
      router.push(`/issues/${newIssue.id}`);
    } catch (err) {
      setError('Failed to create issue');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AppHeader />

      <main className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Report a City Issue</h1>
          <p className="mt-2 text-muted-foreground">
            Help us improve our city by reporting issues you notice
          </p>
        </div>

        <Card className="border border-border p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="flex gap-3 rounded-lg bg-destructive/10 border border-destructive/20 p-4 text-sm text-destructive">
                <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <p>{error}</p>
              </div>
            )}

            {/* Title */}
            <div>
              <label htmlFor="title" className="block text-sm font-medium mb-2">
                Issue Title *
              </label>
              <Input
                id="title"
                name="title"
                type="text"
                placeholder="e.g., Large pothole on Main Street"
                value={formData.title}
                onChange={handleChange}
                disabled={isLoading}
                required
              />
              <p className="text-xs text-muted-foreground mt-1">
                Brief description of the issue
              </p>
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium mb-2">
                Description *
              </label>
              <textarea
                id="description"
                name="description"
                placeholder="Provide detailed information about the issue..."
                value={formData.description}
                onChange={handleChange}
                disabled={isLoading}
                rows={5}
                className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            {/* Address */}
            <div>
              <label htmlFor="address" className="block text-sm font-medium mb-2">
                Address/Location *
              </label>
              <Input
                id="address"
                name="address"
                type="text"
                placeholder="e.g., 123 Main Street, Downtown"
                value={formData.address}
                onChange={handleChange}
                disabled={isLoading}
                required
              />
            </div>

            {/* Coordinates */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="block text-sm font-medium">
                  Location Coordinates *
                </label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleFetchLocation}
                  disabled={isLoading || isLocating}
                  className="flex items-center gap-2"
                >
                  <Locate className={`h-4 w-4 ${isLocating ? 'animate-pulse' : ''}`} />
                  {isLocating ? 'Locating...' : 'Use My Location'}
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="latitude" className="block text-sm font-medium mb-2">
                    Latitude
                  </label>
                  <Input
                    id="latitude"
                    name="latitude"
                    type="number"
                    placeholder="40.7128"
                    value={formData.latitude}
                    onChange={handleChange}
                    disabled={isLoading}
                    step="0.0001"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="longitude" className="block text-sm font-medium mb-2">
                    Longitude
                  </label>
                  <Input
                    id="longitude"
                    name="longitude"
                    type="number"
                    placeholder="-74.0060"
                    value={formData.longitude}
                    onChange={handleChange}
                    disabled={isLoading}
                    step="0.0001"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Category */}
            <div>
              <label htmlFor="category" className="block text-sm font-medium mb-2">
                Category *
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                disabled={isLoading}
                className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="roads">Roads & Pavements</option>
                <option value="utilities">Utilities</option>
                <option value="safety">Safety</option>
                <option value="environment">Environment</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Severity */}
            <div>
              <label htmlFor="severity" className="block text-sm font-medium mb-2">
                Severity Level *
              </label>
              <select
                id="severity"
                name="severity"
                value={formData.severity}
                onChange={handleChange}
                disabled={isLoading}
                className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="low">Low - Minor inconvenience</option>
                <option value="medium">Medium - Should be fixed soon</option>
                <option value="high">High - Needs urgent attention</option>
                <option value="critical">Critical - Safety hazard</option>
              </select>
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Upload Images (Optional)
              </label>
              <div className="space-y-4">
                {/* Image Preview Grid */}
                {images.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {images.map((image, index) => (
                      <div
                        key={index}
                        className="relative aspect-square rounded-lg overflow-hidden border border-border group"
                      >
                        <Image
                          src={image}
                          alt={`Upload ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(index)}
                          className="absolute top-2 right-2 p-1 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                          disabled={isLoading}
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Upload Button */}
                {images.length < 5 && (
                  <label
                    className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors ${
                      isLoading ? 'pointer-events-none opacity-50' : ''
                    }`}
                  >
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                      <p className="text-sm text-muted-foreground">
                        <span className="font-medium text-primary">Click to upload</span> or drag and drop
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        PNG, JPG, WEBP up to 5MB ({images.length}/5 images)
                      </p>
                    </div>
                    <input
                      type="file"
                      className="hidden"
                      accept="image/*"
                      multiple
                      onChange={handleImageUpload}
                      disabled={isLoading}
                    />
                  </label>
                )}
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-4 pt-6">
              <Button
                type="submit"
                className="flex-1 bg-primary hover:bg-primary/90"
                disabled={isLoading}
              >
                {isLoading ? 'Submitting...' : 'Submit Issue'}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => router.push('/dashboard')}
                disabled={isLoading}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>

        {/* Info Section */}
        <Card className="border border-border p-4 mt-8 bg-primary/5">
          <div className="flex gap-3">
            <Locate className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium">Quick Location Tip:</p>
              <p className="text-muted-foreground mt-1">
                Click &quot;Use My Location&quot; to automatically fill in your current coordinates
                and address. Alternatively, you can manually enter coordinates from Google Maps.
              </p>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}
