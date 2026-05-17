'use client';

import { DesignerLayout } from '@/components/layouts/designer-layout';
import { PosterForm, PosterFormData } from '@/components/poster-form';
import { PosterPreview } from '@/components/poster-preview';
import { useGeneratePoster } from '@/hooks/use-generate-poster';
import { AlertCircle } from 'lucide-react';

export default function DesignerPage() {
  const { isLoading, error, generatedPoster, generatePoster, resetPoster } =
    useGeneratePoster();

  const handleFormSubmit = async (formData: PosterFormData) => {
    await generatePoster(formData);
  };

  return (
    <DesignerLayout>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column - Form */}
        <div className="flex flex-col justify-start">
          <div className="space-y-2 mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Create Your Poster</h2>
            <p className="text-slate-600">
              Share your idea and we&apos;ll generate a professional poster design
            </p>
          </div>

          <PosterForm onSubmit={handleFormSubmit} isLoading={isLoading} />

          {error && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-red-900">Error</p>
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Preview */}
        <div className="flex flex-col justify-start">
          {generatedPoster ? (
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-slate-900">Your Poster</h2>
                <p className="text-slate-600">Preview and download your design</p>
              </div>

              <PosterPreview
                title={generatedPoster.title}
                imageSrc={generatedPoster.imageSrc}
                description={generatedPoster.description}
              />

              <button
                onClick={resetPoster}
                className="w-full px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              >
                Create Another
              </button>
            </div>
          ) : (
            <div className="space-y-6 h-full min-h-96 flex flex-col justify-center items-center text-center bg-white/50 rounded-lg border-2 border-dashed border-slate-200 p-8">
              <div className="space-y-2">
                <svg
                  className="w-16 h-16 mx-auto text-slate-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <h3 className="text-lg font-semibold text-slate-900">
                  No poster yet
                </h3>
                <p className="text-slate-600 text-sm">
                  Fill out the form on the left and generate your poster
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </DesignerLayout>
  );
}
