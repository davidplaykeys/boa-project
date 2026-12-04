import type { Metadata } from 'next';
import Workshops from '@/components/sections/Workshops';

export const metadata: Metadata = {
  title: 'Workshops',
  description: 'Weekly creative workshops plus career guidance and life coaching sessions at BOA Garden.',
  alternates: { canonical: '/workshops/' },
  openGraph: {
    title: 'Workshops | BOA GARDEN',
    description: 'Weekly creative workshops plus career guidance and life coaching sessions at BOA Garden.',
    url: '/workshops/',
  },
};

export default function Page() {
  return <Workshops />;
}
