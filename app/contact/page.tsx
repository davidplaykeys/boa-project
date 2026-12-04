import type { Metadata } from 'next';
import Contact from '@/components/sections/Contact';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with BOA Garden by WhatsApp, email or the enquiry form.',
  alternates: { canonical: '/contact/' },
  openGraph: {
    title: 'Contact | BOA GARDEN',
    description: 'Get in touch with BOA Garden by WhatsApp, email or the enquiry form.',
    url: '/contact/',
  },
};

export default function Page() {
  return <Contact />;
}
