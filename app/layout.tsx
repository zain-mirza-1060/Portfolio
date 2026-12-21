import '@/styles/globals.css';
import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { getIntro, getTechStacks } from '@/lib/content';

const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-inter' });
const display = Space_Grotesk({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-display' });

export function generateMetadata(): Metadata {
  const intro = getIntro();
  const { primary } = getTechStacks();
  const title = `${intro.name} | ${intro.title}`;
  const description = `${intro.title} with ${intro.yearsExperience} years in software engineering. ${intro.tagline}`;
  return {
    title,
    description,
    keywords: [intro.title, ...primary, 'LLMs', 'RAG', 'AI Agents'],
    authors: [{ name: intro.name }],
    openGraph: { title, description, type: 'website' },
  };
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover', // Handle notches and safe areas
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${display.variable}`}>
      <body className="font-sans">
        {/* Skip to main content for accessibility */}
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-6 focus:py-3 focus:bg-accent focus:text-ink focus:rounded-lg focus:shadow-lg"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
} 