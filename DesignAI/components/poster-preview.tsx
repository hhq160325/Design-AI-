'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

interface PosterPreviewProps {
  title: string;
  imageSrc: string;
  description: string;
  onDownload?: () => void;
}

export function PosterPreview({
  title,
  imageSrc,
  description,
  onDownload,
}: PosterPreviewProps) {
  const handleDownload = async () => {
    try {
      const response = await fetch(imageSrc);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${title.replace(/\s+/g, '-').toLowerCase()}-poster.jpg`;
      document.body.appendChild(link);
      link.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(link);
    } catch (error) {
      console.error('Download failed:', error);
    }

    onDownload?.();
  };

  return (
    <div className="w-full space-y-4">
      <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-border shadow-lg">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 500px"
          priority
        />
      </div>

      <div className="space-y-3">
        <div>
          <h3 className="text-xl font-bold text-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground mt-2 line-clamp-3">
            {description}
          </p>
        </div>

        <Button
          onClick={handleDownload}
          className="w-full gap-2"
          variant="default"
        >
          <Download className="w-4 h-4" />
          Download Poster
        </Button>
      </div>
    </div>
  );
}
