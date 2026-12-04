import type { Metadata } from 'next';
import ShineClub from '@/components/sections/ShineClub';

export const metadata: Metadata = {
  title: 'BOA Shine Club',
  description: 'BOA Shine Club helps children, teenagers and adults explore interests, talents and personal growth.',
  alternates: { canonical: '/shine-club/' },
  openGraph: {
    title: 'BOA Shine Club | BOA GARDEN',
    description: 'BOA Shine Club helps children, teenagers and adults explore interests, talents and personal growth.',
    url: '/shine-club/',
  },
};

export default function Page() {
  return <ShineClub />;
}
