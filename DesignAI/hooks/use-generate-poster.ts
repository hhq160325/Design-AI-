import { useState, useCallback } from 'react';
import { PosterFormData } from '@/components/poster-form';

export interface GeneratedPoster {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  category: string;
  createdAt: Date;
}

const DEMO_POSTERS: Record<string, string> = {
  football: '/posters/football-demo.jpg',
  gaming: '/posters/gaming-demo.jpg',
  fashion: '/posters/fashion-demo.jpg',
  car: '/posters/car-demo.jpg',
  other: '/posters/football-demo.jpg',
};

export function useGeneratePoster() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedPoster, setGeneratedPoster] = useState<GeneratedPoster | null>(null);

  const generatePoster = useCallback(async (formData: PosterFormData) => {
    setIsLoading(true);
    setError(null);

    try {
      // Simulate API call delay for demo
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Get demo image based on category
      const imageSrc = DEMO_POSTERS[formData.category] || DEMO_POSTERS.other;

      const poster: GeneratedPoster = {
        id: `poster-${Date.now()}`,
        title: formData.title,
        description: formData.description,
        imageSrc,
        category: formData.category,
        createdAt: new Date(),
      };

      setGeneratedPoster(poster);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate poster');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const resetPoster = useCallback(() => {
    setGeneratedPoster(null);
    setError(null);
  }, []);

  return {
    isLoading,
    error,
    generatedPoster,
    generatePoster,
    resetPoster,
  };
}
