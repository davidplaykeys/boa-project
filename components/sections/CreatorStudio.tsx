import { ArrowUpRight } from 'lucide-react';
import { waLink } from '@/lib/site';

export default function CreatorStudio() {
  return (
    <section id="studio" className="section studio">
      <div className="wrap">
        <div className="studio-top">
          <div>
            <p className="eyebrow gold">BOA CREATOR STUDIO</p>
            <h2>{'Your talent.\nYour space to create.'}</h2>
            <p className="studio-intro">
              Bring a talent, an idea or a project. Practise music and instruments, rehearse dance or drama, tell
              stories, demonstrate your art, or create photos, podcasts and videos. Open to children, teenagers and
              adults; parents can bring their children, too.
            </p>
            <div className="studio-talents" aria-label="Talents to practise and record">
              <span>
                <span>Music & instruments</span>
              </span>
              <span>
                <span>Dance & movement</span>
              </span>
              <span>
                <span>Drama & storytelling</span>
              </span>
              <span>
                <span>Art & demonstrations</span>
              </span>
              <span>
                <span>Photos & videos</span>
              </span>
              <span>
                <span>Podcasts & presenting</span>
              </span>
            </div>
            <p className="studio-membership">
              Shine Club membership includes scheduled Creator Studio access in Bengaluru. Member slots and booking
              allowances are confirmed before joining. You can also book independently; private production and editing
              are priced separately.
            </p>
            <a href={waLink()} className="btn btn-gold" target="_blank" rel="noopener noreferrer">
              <span>Plan your studio session</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="studio-collage">
            <div className="visual">
              <img
                className="site-picture"
                src="/images/img-11.webp"
                alt="Two men creating a studio photograph of a handmade sculpture"
                decoding="async"
              />{' '}
            </div>
            <div className="visual studio-small">
              <img
                className="site-picture"
                src="/images/img-12.webp"
                alt="Record your creativity with a young woman"
                decoding="async"
              />{' '}
            </div>
            <span className="photo-stamp">PRACTISE · RECORD · CREATE</span>
          </div>
        </div>
        <div className="studio-age-moments">
          <figure>
            <div className="visual">
              <img
                className="site-picture"
                src="/images/img-13.webp"
                alt="Two boys and two girls proudly present a handcrafted garden robot"
                decoding="async"
              />{' '}
            </div>
            <figcaption>
              <span>Young ideas deserve a stage.</span>
            </figcaption>
          </figure>
          <figure>
            <div className="visual">
              <img
                className="site-picture"
                src="/images/img-14.webp"
                alt="Two teenage boys and two teenage girls collaborate on a short film with a phone and storyboard."
                decoding="async"
              />{' '}
            </div>
            <figcaption>
              <span>Make your next story together.</span>
            </figcaption>
          </figure>
        </div>
        <div className="studio-steps">
          <div>
            <span className="number">01</span>
            <div>
              <h3>Practise</h3>
              <p>Work on your instrument, movement, performance or creative idea. Bring what you love doing.</p>
            </div>
          </div>
          <div>
            <span className="number">02</span>
            <div>
              <h3>Record</h3>
              <p>Capture a performance, demonstration, story or creative project through photos, audio or video.</p>
            </div>
          </div>
          <div>
            <span className="number">03</span>
            <div>
              <h3>Keep & share</h3>
              <p>Create something for your portfolio, your audience or your family. Tell us what you want to make.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
