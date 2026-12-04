import type { Metadata } from 'next';
import CreatorStudio from '@/components/sections/CreatorStudio';

export const metadata: Metadata = {
  title: 'BOA Creator Studio',
  description: 'BOA Creator Studio: a space to practise, create and record your talent.',
  alternates: { canonical: '/creator-studio/' },
  openGraph: {
    title: 'BOA Creator Studio | BOA GARDEN',
    description: 'BOA Creator Studio: a space to practise, create and record your talent.',
    url: '/creator-studio/',
  },
};

export default function Page() {
  return <CreatorStudio />;
}
