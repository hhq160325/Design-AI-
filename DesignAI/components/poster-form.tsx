'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface PosterFormProps {
  onSubmit: (formData: PosterFormData) => void;
  isLoading?: boolean;
}

export interface PosterFormData {
  title: string;
  description: string;
  category: 'football' | 'gaming' | 'fashion' | 'car' | 'other';
}

const CATEGORIES = [
  { value: 'football', label: 'Football' },
  { value: 'gaming', label: 'Gaming' },
  { value: 'fashion', label: 'Fashion' },
  { value: 'car', label: 'Car' },
  { value: 'other', label: 'Other' },
] as const;

export function PosterForm({ onSubmit, isLoading = false }: PosterFormProps) {
  const [formData, setFormData] = useState<PosterFormData>({
    title: '',
    description: '',
    category: 'football',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title.trim() && formData.description.trim()) {
      onSubmit(formData);
    }
  };

  const handleChange = (
    field: keyof PosterFormData,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 w-full max-w-md">
      <div className="space-y-2">
        <Label htmlFor="title" className="text-sm font-medium">
          Poster Title
        </Label>
        <Input
          id="title"
          type="text"
          placeholder="e.g., Championship 2024"
          value={formData.title}
          onChange={(e) => handleChange('title', e.target.value)}
          disabled={isLoading}
          className="w-full"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description" className="text-sm font-medium">
          Description
        </Label>
        <Textarea
          id="description"
          placeholder="Describe your poster idea in detail..."
          value={formData.description}
          onChange={(e) => handleChange('description', e.target.value)}
          disabled={isLoading}
          className="w-full resize-none"
          rows={4}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="category" className="text-sm font-medium">
          Category
        </Label>
        <select
          id="category"
          value={formData.category}
          onChange={(e) =>
            handleChange('category', e.target.value as PosterFormData['category'])
          }
          disabled={isLoading}
          className="w-full px-3 py-2 border border-input rounded-md bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>
      </div>

      <Button
        type="submit"
        disabled={isLoading}
        className="w-full"
        size="lg"
      >
        {isLoading ? 'Generating...' : 'Generate Poster'}
      </Button>
    </form>
  );
}
