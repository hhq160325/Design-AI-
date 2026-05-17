'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Palette, Download } from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: Palette,
      title: 'Creative Ideas',
      description: 'Share your unique ideas and vision for your poster',
    },
    {
      icon: Zap,
      title: 'Instant Generation',
      description: 'Get professional poster designs in seconds',
    },
    {
      icon: Download,
      title: 'Easy Download',
      description: 'Download your posters in high quality',
    },
  ];

  const categories = [
    { name: 'Football', emoji: '⚽', color: 'from-green-400 to-blue-500' },
    { name: 'Gaming', emoji: '🎮', color: 'from-purple-400 to-pink-500' },
    { name: 'Fashion', emoji: '👗', color: 'from-pink-400 to-red-500' },
    { name: 'Cars', emoji: '🏎️', color: 'from-red-400 to-yellow-500' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="border-b border-slate-700/50 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">Design Demo Studio</h1>
          <Link href="/designer">
            <Button variant="default" size="sm">
              Get Started
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">
            Create Stunning Posters
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Turn your creative ideas into professional poster designs instantly.
            Perfect for sports, gaming, fashion, and more.
          </p>
        </div>

        <Link href="/designer">
          <Button size="lg" className="bg-blue-500 hover:bg-blue-600 gap-2">
            Start Creating <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((feature, idx) => {
          const Icon = feature.icon;
          return (
            <div
              key={idx}
              className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-8 text-left space-y-4 hover:border-slate-600 transition-colors"
            >
              <Icon className="w-8 h-8 text-blue-400" />
              <h3 className="text-lg font-semibold">{feature.title}</h3>
              <p className="text-slate-400 text-sm">{feature.description}</p>
            </div>
          );
        })}
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 space-y-8">
        <div className="text-center space-y-2">
          <h3 className="text-3xl font-bold">Supported Categories</h3>
          <p className="text-slate-400">Generate posters for any type of content</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className={`bg-gradient-to-br ${cat.color} rounded-lg p-8 text-center space-y-3 hover:shadow-lg transition-shadow cursor-pointer group`}
            >
              <div className="text-4xl group-hover:scale-110 transition-transform">
                {cat.emoji}
              </div>
              <h4 className="font-semibold text-white">{cat.name}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 space-y-8 text-center">
        <div className="space-y-4">
          <h3 className="text-3xl font-bold">Ready to Create?</h3>
          <p className="text-slate-400 text-lg">
            Start generating professional posters right now
          </p>
        </div>

        <Link href="/designer">
          <Button size="lg" className="bg-blue-500 hover:bg-blue-600 gap-2">
            Open Designer <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700/50 bg-slate-900/50 backdrop-blur-sm mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8 text-center text-slate-400 text-sm space-y-2">
          <p>Design Demo Studio • Create beautiful posters with AI-powered ideas</p>
          <p>Version 1.0 - Demo Mode</p>
        </div>
      </footer>
    </div>
  );
}
