import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SiteBehaviour from '@/components/SiteBehaviour';
import { SITE } from '@/lib/site';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'BOA GARDEN | Joy finds direction.', template: '%s | BOA GARDEN' },
  description:
    'BOA Garden: creative programmes, a creator studio, weekly workshops and activity books for children, teenagers and adults.',
  icons: { icon: '/favicon.svg' },
  openGraph: { type: 'website', siteName: 'BOA GARDEN', images: ['/images/img-01.webp'] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,450;9..40,500;9..40,550;9..40,600;9..40,650;9..40,700&family=DM+Serif+Display:ital@0;1&display=swap"
        />
      </head>
      <body>
        <div className="site">
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
        <SiteBehaviour />
      </body>
    </html>
  );
}
