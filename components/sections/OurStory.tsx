import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { waLink } from '@/lib/site';

export default function OurStory() {
  return (
    <section id="about" className="section about">
      <div className="wrap about-grid">
        <div>
          <p className="eyebrow">THE HEART OF BOA GARDEN</p>
          <h2>{'Be One Awesome.\nBuild One Another.'}</h2>
          <p>
            We believe personal growth and creative expression belong together. BOA Garden brings guidance, useful
            resources and uplifting experiences into everyday life — helping people discover their strengths and
            encourage one another.
          </p>
          <p className="founder">Kiran Kumar · Founder, BOA Garden</p>
          <Link href="/" className="text-link">
            {'Explore BOA Garden '}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <div className="visual about-image">
            <img
              className="site-picture"
              src="/images/img-30.webp"
              alt="Two men and two women building a creative model together"
              decoding="async"
            />{' '}
          </div>
        </div>
        <div className="about-notes">
          <div>
            <span>01</span>
            <div>
              <h3>Our vision</h3>
              <p>
                People discovering their strengths, living with purpose and building one another through wisdom,
                creativity and care.
              </p>
            </div>
          </div>
          <div>
            <span>02</span>
            <div>
              <h3>Be a Guiding Star</h3>
              <p>Mentors, teachers, coaches, counsellors and artists: share your expertise and help someone grow.</p>
              <a href={waLink()} className="text-link" target="_blank" rel="noopener noreferrer">
                {'Let’s connect '}
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div>
            <span>03</span>
            <div>
              <h3>Values & Wisdom</h3>
              <p>
                Explore Bible-based wisdom through practical conversations, stories and activities. Ask about suitable
                themes and resources.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
