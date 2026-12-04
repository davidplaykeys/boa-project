import type { Metadata } from 'next';
import Shop from '@/components/sections/Shop';

export const metadata: Metadata = {
  title: 'BOA Shop',
  description:
    'Activity books and activity boxes for children, teenagers, adults and supported learners, in PDF or print.',
  alternates: { canonical: '/shop/' },
  openGraph: {
    title: 'BOA Shop | BOA GARDEN',
    description:
      'Activity books and activity boxes for children, teenagers, adults and supported learners, in PDF or print.',
    url: '/shop/',
  },
};

export default function Page() {
  return <Shop />;
}
