import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Avi - AI Automation Specialist',
  description: 'Personal portfolio of Avi, a freelance AI automation specialist building n8n workflows and AI agents.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-white text-gray-900 antialiased selection:bg-indigo-100 selection:text-indigo-900`}>
        {/*
          SmoothScrollProvider is the client boundary.
          Everything inside gets Lenis smooth scroll + GSAP ScrollTrigger sync.
          layout.tsx itself remains a Server Component.
        */}
        <SmoothScrollProvider>
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
