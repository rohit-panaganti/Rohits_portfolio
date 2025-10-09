import type { Metadata } from 'next';
import './globals.css';
import { BackgroundStars } from '@/components/background-stars';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "Krishna Prasad Goud Bujagouni's Portfolio",
  description: 'Portfolio of Krishna Prasad Goud Bujagouni, an AI and ML Software Engineer.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <BackgroundStars />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
