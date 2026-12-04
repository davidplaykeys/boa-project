import Link from 'next/link';
import { ArrowUpRight, BookOpen, Sparkles, Video } from 'lucide-react';

export default function Pathways() {
  return (
    <section className="pathways">
      <div className="wrap">
        <p className="eyebrow">What would you love to do?</p>
        <div className="pathway-grid">
          <Link href="/shine-club/">
            <Sparkles size={30} aria-hidden="true" />
            <div>
              <h3>Grow & shine</h3>
              <p>Find a club or creative activity.</p>
            </div>
            <ArrowUpRight size={21} aria-hidden="true" />
          </Link>
          <Link href="/creator-studio/">
            <Video size={30} aria-hidden="true" />
            <div>
              <h3>Practise & record</h3>
              <p>Give your talent a space.</p>
            </div>
            <ArrowUpRight size={21} aria-hidden="true" />
          </Link>
          <Link href="/shop/">
            <BookOpen size={30} aria-hidden="true" />
            <div>
              <h3>Play & discover</h3>
              <p>Bring creativity home.</p>
            </div>
            <ArrowUpRight size={21} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
