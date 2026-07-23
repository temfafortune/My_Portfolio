import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

export const metadata: Metadata = {
  title: 'Fortunee Temfa | Embedded Systems Engineer',
  description:
    'Embedded systems engineer blending hardware insight with software craftsmanship, focused on low-level development and reliable systems.',
  keywords: [
    'Embedded Systems',
    'Hardware Design',
    'C/C++',
    'Low-Level Programming',
    'Software Engineering',
  ],
  authors: [{ name: 'Temfa N. Fortunee' }],
  creator: 'Temfa N. Fortunee',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://your-domain.com',
    title: 'Fortunee Temfa | Embedded Systems Engineer',
    description:
      'Embedded systems engineer blending hardware insight with software craftsmanship, focused on low-level development and reliable systems.',
    siteName: 'Fortunee Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fortunee Temfa | Embedded Systems Engineer',
    description: 'Embedded systems engineer blending hardware insight with software craftsmanship.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-body antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
