'use client';

import { ReactNode } from 'react';

interface DesignerLayoutProps {
  children: ReactNode;
}

export function DesignerLayout({ children }: DesignerLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Design Demo Studio</h1>
              <p className="text-sm text-slate-600 mt-1">Create stunning posters from your ideas</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                v1.0 Demo
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white/50 backdrop-blur-sm mt-20">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center text-sm text-slate-600">
            <p>Design Demo Studio • Create beautiful posters with AI-powered ideas</p>
            <p className="mt-2 text-xs text-slate-500">Version 1.0 - Demo Mode</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
