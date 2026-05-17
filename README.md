Design-AI

Website provides a platform support designers create an poster . user input the ideas ,Fal AI integration creates the poster following user ideas. Design Demo Studio - AI Poster Generator

A professional poster generation web application built with React, TypeScript, and Next.js 15. This is the v1.0 demo version perfect for designers looking to showcase poster design capabilities.

- Creative Input Form Users can submit poster ideas with titles, descriptions, and category selection

- Instant Poster Generation Demo mode with pre-built poster templates for different categories

- Multiple Categories Football, Gaming, Fashion, Cars, and Custom

- Download Functionality Export generated posters as high-quality images

- Professional UI Clean, modern interface with responsive design

- Structured Architecture Layer-based component organization (Pages → Layouts → Components → UI)

Project Structure

design-demo-studio/

├── app/

│ ├── layout.tsx # Root layout with metadata

│ ├── globals.css # Global styles and design tokens

│ ├── page.tsx # Landing/home page

│ ├── designer/

│ │ └── page.tsx # Designer tool page

│ └── api/

│ └── (future API routes)

├── components/

│ ├── poster-form.tsx # Form component for user input

│ ├── poster-preview.tsx # Display and download generated poster

│ ├── layouts/

│ │ └── designer-layout.tsx # Layout wrapper for designer page

│ └── ui/ # shadcn/ui components (Button, Input, etc.)

├── hooks/

│ └── use-generate-poster.ts # Custom hook for poster generation logic

├── public/

│ └── posters/ # Demo poster images

│ ├── football-demo.jpg

│ ├── gaming-demo.jpg

│ ├── fashion-demo.jpg

│ └── car-demo.jpg

└── README.md

Architecture Layers

1. Pages Layer (`app/page.tsx`, `app/designer/page.tsx`)

- Entry points for each route

- Handles page-level orchestration

2. Layouts Layer (`components/layouts/`)

- Reusable page structure components

- Header, footer, navigation management

3. Components Layer (`components/poster-form.tsx`, `components/poster-preview.tsx`)

- Feature-specific components

- Form handling, preview display

4. UI Layer (`components/ui/`)

- Base UI primitives (Button, Input, Textarea)

- Styling and interaction basics

5. Hooks Layer (`hooks/`)

- Business logic extraction

- State management for poster generation

Getting Started

Prerequisites

- Node.js 18+ or npm 8+

- Modern browser with ES2020+ support

Installation

1. Install dependencies

npm install

2. Run the development server:

npm run dev/ npm start

3. Open in browser:

Navigate to [http://localhost:3000](http://localhost:3000)

How to Use

Landing Page (`/`)

- Overview of the application

- Feature highlights

- Quick access to the designer tool

Designer Page (`/designer`)

1. Fill the Form

- Enter a poster title

- Describe your idea in detail

- Select a category (Football, Gaming, Fashion, Cars, Other)

2. Generate Poster

- Click "Generate Poster" button

- Wait for the demo to generate (simulated 1.5s delay)

3. View & Download

- Preview your generated poster

- Click "Download Poster" to save the image

- Click "Create Another" to generate more posters

Technologies Used

Next.js 15 React framework with App Router

TypeScript Type-safe JavaScript

Tailwind CSS Utility-first CSS framework

shadcn/ui High-quality UI components

React Hooks State management

Lucide Icons Icon library

Returns:

- isLoading: Loading state

- error: Error message if generation fails

- generatedPoster: Generated poster data

- generatePoster(): Function to generate poster

- resetPoster(): Function to reset state

DesignerLayout

Layout wrapper for the designer page with header and footer.

Design System

Colors

- Primary Blue-500 to Blue-600

- Background Slate-50 to Slate-100

- Text Slate-900 to Slate-600

- Accents Gradient colors for category cards

Typography

- Headings Bold, clear hierarchy

- Body Text Readable line-height with proper spacing

- Responsive Scales appropriately on mobile and desktop

Spacing & Layout

- Grid System Mobile-first responsive grid

- Gap/Padding Consistent Tailwind scale (4px, 8px, 12px, etc.)

- Breakpoints Tailwind defaults (sm, md, lg, xl)

Future Enhancements

Version 2.0 (Planned)

- [ ] Real AI image generation using Fal AI

- [ ] User authentication and poster history

- [ ] Design customization (colors, fonts, layouts)

- [ ] Batch poster generation

- [ ] Template library

- [ ] Poster analytics and insights

- [ ] Social media sharing

- [ ] Team collaboration features

Backend Integration

- [ ] Database setup (Supabase/Neon)

- [ ] User profiles and authentication

- [ ] Poster storage and retrieval

- [ ] Analytics tracking

Security

- Input validation on forms

- XSS protection via React's built-in escaping

- No sensitive data stored client-side

- Secure image downloads

Browser Support

- Chrome/Edge (latest)

- Firefox (latest)

- Safari (latest)

- Mobile browsers

License

This project is open source and available for educational and commercial use.

Contributing

Contributions are welcome! To contribute:

1. Create a feature branch

2. Make your changes

3. Submit a pull request

Support

For issues, questions, or feedback, please open an issue on the repository.

Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)

- [React TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/react.html)

- [Tailwind CSS Docs](https://tailwindcss.com/docs)

- [shadcn/ui Components](https://ui.shadcn.com/)

Design Demo Studio v1.0 • Made for designers, by designers
