import type {Metadata} from 'next';
import './globals.css';
import {FirebaseClientProvider} from '@/firebase/client-provider';
import {Toaster} from '@/components/ui/toaster';
import {cn} from '@/lib/utils';

export const metadata: Metadata = {
  title: 'PromptWise',
  description: 'Improve your AI prompts for better results.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('font-body antialiased h-full')}>
        <FirebaseClientProvider>
          {children}
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
