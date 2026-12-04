import type { Metadata } from 'next';
import OurStory from '@/components/sections/OurStory';

export const metadata: Metadata = {
  title: 'Our Story',
  description: 'The vision behind BOA Garden: Be One Awesome, Build One Another.',
  alternates: { canonical: '/our-story/' },
  openGraph: {
    title: 'Our Story | BOA GARDEN',
    description: 'The vision behind BOA Garden: Be One Awesome, Build One Another.',
    url: '/our-story/',
  },
};

export default function Page() {
  return <OurStory />;
}
