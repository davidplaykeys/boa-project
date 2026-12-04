import { Camera, SquarePlay } from 'lucide-react';
import { SITE } from '@/lib/site';

export default function Gallery() {
  return (
    <section id="gallery" className="section gallery">
      <div className="wrap">
        <div className="split-heading">
          <div>
            <p className="eyebrow">ROOM FOR YOUR STORIES</p>
            <h2>Create. Connect. Come alive.</h2>
          </div>
          <p>A glimpse of the games, stories, conversations and creative possibilities you can explore.</p>
        </div>
        <div className="gallery-grid">
          <figure>
            <div className="visual">
              <img
                className="site-picture"
                src="/images/img-27.webp"
                alt="Two boys and two girls solve a tabletop treasure mystery together"
                decoding="async"
              />{' '}
            </div>
            <figcaption>
              <span>Talent deserves a little time.</span>
            </figcaption>
          </figure>
          <figure>
            <div className="visual">
              <img
                className="site-picture"
                src="/images/img-28.webp"
                alt="Two teenage boys and two teenage girls create a photo story together in a garden studio."
                decoding="async"
              />{' '}
            </div>
            <figcaption>
              <span>Make memories worth keeping.</span>
            </figcaption>
          </figure>
          <figure>
            <div className="visual">
              <img
                className="site-picture"
                src="/images/img-29.webp"
                alt="Two men and two women creating a studio photograph of a handmade sculpture"
                decoding="async"
              />{' '}
            </div>
            <figcaption>
              <span>Fresh perspectives. Shared possibilities.</span>
            </figcaption>
          </figure>
        </div>
        <div className="social-row">
          <a
            href={SITE.youtube || '#'}
            data-coming-soon={SITE.youtube ? undefined : ''}
            target={SITE.youtube ? '_blank' : undefined}
            rel="noopener noreferrer"
            className="social-link"
          >
            <SquarePlay size={20} aria-hidden="true" />
            <span>YouTube</span>
            {!SITE.youtube && <span className="soon">Coming soon</span>}
          </a>
          <a
            href={SITE.instagram || '#'}
            data-coming-soon={SITE.instagram ? undefined : ''}
            target={SITE.instagram ? '_blank' : undefined}
            rel="noopener noreferrer"
            className="social-link"
          >
            <Camera size={18} aria-hidden="true" />
            <span>Instagram</span>
            {!SITE.instagram && <span className="soon">Coming soon</span>}
          </a>
        </div>
      </div>
    </section>
  );
}
