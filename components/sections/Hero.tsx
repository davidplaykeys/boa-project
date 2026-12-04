import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">A LITTLE CREATIVITY. A WORLD OF POSSIBILITY.</p>
        <h1>Joy finds direction.</h1>
        <span className="hero-flourish" aria-hidden="true">
          ✧
        </span>
        <p className="hero-description">
          Discover your talents. Grow as a person. Make something that matters. Find your place at BOA Garden.
        </p>
        <div className="hero-buttons">
          <details className="programme-picker navigation-picker" name="boa-navigation">
            <summary className="btn btn-navy">
              <span>Find My Programme</span>
              <ChevronDown size={17} aria-hidden="true" />
            </summary>
            <nav className="programme-options" aria-label="Choose your programme">
              <Link href="/shine-club/">
                <span>
                  <strong>BOA Shine Club</strong>
                  <small>Explore interests, talents and personal growth.</small>
                </span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/creator-studio/">
                <span>
                  <strong>BOA Creator Studio</strong>
                  <small>Practise, create and record.</small>
                </span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/workshops/">
                <span>
                  <strong>Workshops</strong>
                  <small>Find practical sessions and upcoming batches.</small>
                </span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </nav>
          </details>
          <details className="navigation-picker shop-picker" name="boa-navigation">
            <summary className="btn shop-summary">
              <span>Shop</span>
              <ChevronDown size={16} aria-hidden="true" />
            </summary>
            <nav className="programme-options shop-options" aria-label="Choose a Shop collection">
              <Link href="/shop/#child-workbook">
                <strong>Children</strong>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/shop/#teen-workbook">
                <strong>Teenagers</strong>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/shop/#adult-workbook">
                <strong>Adults</strong>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/shop/#supported-workbook">
                <strong>Supported Learning</strong>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link className="shop-view-all" href="/shop/">
                <strong>View All Shop</strong>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </nav>
          </details>
        </div>
        <div className="hero-bottom">
          <span className="little-line"></span>
          <span>A place to practise. People to grow with.</span>
        </div>
      </div>
      <div className="hero-image">
        <div className="visual">
          <img
            className="site-picture"
            src="/images/img-01.webp"
            alt="Two young men and two young women begin a collaborative creative project in a sunny studio."
            decoding="async"
          />{' '}
        </div>
        <div className="hero-caption">
          <span>CREATE.</span>
          <span>CONNECT.</span>
          <span>COME ALIVE.</span>
        </div>
      </div>
    </section>
  );
}
