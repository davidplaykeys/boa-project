import { ArrowRight, ArrowUpRight, CalendarDays, CircleCheck, Clock3, ShoppingBag } from 'lucide-react';
import { waLink } from '@/lib/site';

export default function Workshops() {
  return (
    <section id="workshops" className="section workshop weekly-workshops">
      <div className="wrap">
        <div className="workshop-intro-grid">
          <div>
            <p className="eyebrow">BOA GARDEN WORKSHOPS</p>
            <h2>{'Come curious.\nLeave with something yours.'}</h2>
            <p className="workshop-description">
              A new skill, a small creation, a satisfying discovery. Join practical online and in-person (offline)
              workshops where you take part, try things and get encouraging feedback.
            </p>
            <div className="workshop-badges">
              <span>
                <CalendarDays size={16} aria-hidden="true" />
                <span>Creative workshops & practical learning</span>
              </span>
              <span>Online & in-person batches</span>
            </div>
            <p className="workshop-schedule-note">
              Online and in-person (offline) batches are available. Each event confirms its format, dates, timings and
              location or joining link. Contact us for upcoming batches.
            </p>
          </div>
          <div className="visual">
            <img
              className="site-picture"
              src="/images/img-15.webp"
              alt="Two young men begin a creative project in a welcoming garden studio."
              decoding="async"
            />{' '}
          </div>
        </div>
        <div className="workshop-family creative">
          <div className="workshop-family-heading">
            <h3>Create, connect & discover.</h3>
          </div>
          <div className="weekly-workshop-grid">
            <article className="weekly-workshop-card illustrated-workshop">
              <div className="visual">
                <img
                  className="site-picture"
                  src="/images/img-16.webp"
                  alt="Speak with confidence with a young man"
                  decoding="async"
                />{' '}
              </div>
              <div className="workshop-card-content">
                <div className="workshop-card-top">
                  <span className="workshop-number">01</span>
                  <p className="eyebrow">CONNECT & EXPRESS</p>
                </div>
                <h3>Speak With Ease</h3>
                <div className="event-tags">
                  <span>Online & in-person batches</span>
                  <span>Adults</span>
                </div>
                <p className="workshop-card-description">
                  Practise introducing yourself, telling a short story and handling an everyday conversation. Receive
                  feedback, then try again.
                </p>
                <div className="workshop-takeaway">
                  <p className="eyebrow">YOU TAKE HOME</p>
                  <p>A polished introduction and practical conversation prompts.</p>
                </div>
                <dl className="workshop-card-details">
                  <div>
                    <dt>
                      <CalendarDays size={15} aria-hidden="true" />
                      Batches
                    </dt>
                    <dd>
                      <span>Date to be announced</span>
                    </dd>
                  </div>
                  <div>
                    <dt>
                      <Clock3 size={15} aria-hidden="true" />
                      Time
                    </dt>
                    <dd>
                      <span>Time to be announced</span>
                    </dd>
                  </div>
                  <div>
                    <dt>
                      <Clock3 size={15} aria-hidden="true" />
                      Length
                    </dt>
                    <dd>
                      <span>75 minutes</span>
                    </dd>
                  </div>
                  <div>
                    <dt>
                      <ShoppingBag size={15} aria-hidden="true" />
                      Price
                    </dt>
                    <dd>
                      <span>₹499 per person</span>
                    </dd>
                  </div>
                </dl>
                <a
                  className="text-link workshop-details-link"
                  href={waLink("Hello BOA Garden, I'd like the details and modules for the Speak With Ease workshop.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {'View details & modules '}
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a href={waLink()} className="text-link workshop-card-cta" target="_blank" rel="noopener noreferrer">
                  <span>Join the interest list</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </article>
            <article className="weekly-workshop-card illustrated-workshop">
              <div className="visual">
                <img
                  className="site-picture"
                  src="/images/img-17.webp"
                  alt="Two women creating a studio photograph of a handmade sculpture"
                  decoding="async"
                />{' '}
              </div>
              <div className="workshop-card-content">
                <div className="workshop-card-top">
                  <span className="workshop-number">02</span>
                  <p className="eyebrow">MAKE & CREATE</p>
                </div>
                <h3>Create Your First Mini-Video</h3>
                <div className="event-tags">
                  <span>Online & in-person batches</span>
                  <span>Adults</span>
                </div>
                <p className="workshop-card-description">
                  Choose a subject, plan three shots and record with your phone. Get guidance as you assemble a simple
                  video sequence.
                </p>
                <div className="workshop-takeaway">
                  <p className="eyebrow">YOU TAKE HOME</p>
                  <p>A short draft video and a reusable planning sheet.</p>
                </div>
                <dl className="workshop-card-details">
                  <div>
                    <dt>
                      <CalendarDays size={15} aria-hidden="true" />
                      Batches
                    </dt>
                    <dd>
                      <span>Date to be announced</span>
                    </dd>
                  </div>
                  <div>
                    <dt>
                      <Clock3 size={15} aria-hidden="true" />
                      Time
                    </dt>
                    <dd>
                      <span>Time to be announced</span>
                    </dd>
                  </div>
                  <div>
                    <dt>
                      <Clock3 size={15} aria-hidden="true" />
                      Length
                    </dt>
                    <dd>
                      <span>90 minutes</span>
                    </dd>
                  </div>
                  <div>
                    <dt>
                      <ShoppingBag size={15} aria-hidden="true" />
                      Price
                    </dt>
                    <dd>
                      <span>₹699 per person</span>
                    </dd>
                  </div>
                </dl>
                <a
                  className="text-link workshop-details-link"
                  href={waLink(
                    "Hello BOA Garden, I'd like the details and modules for the Create Your First Mini-Video workshop.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {'View details & modules '}
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a href={waLink()} className="text-link workshop-card-cta" target="_blank" rel="noopener noreferrer">
                  <span>Join the interest list</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </article>
            <article className="weekly-workshop-card illustrated-workshop">
              <div className="visual">
                <img
                  className="site-picture"
                  src="/images/img-18.webp"
                  alt="Strategy & social play with a young woman"
                  decoding="async"
                />{' '}
              </div>
              <div className="workshop-card-content">
                <div className="workshop-card-top">
                  <span className="workshop-number">03</span>
                  <p className="eyebrow">PLAY & DISCOVER</p>
                </div>
                <h3>Crack the Case</h3>
                <div className="event-tags">
                  <span>Online & in-person batches</span>
                  <span>Adults</span>
                </div>
                <p className="workshop-card-description">
                  Play and build a mystery. Solve clues together, discover how they work and create a small puzzle of
                  your own.
                </p>
                <div className="workshop-takeaway">
                  <p className="eyebrow">YOU TAKE HOME</p>
                  <p>Your own playable puzzle and a BOA mini mystery pack.</p>
                </div>
                <dl className="workshop-card-details">
                  <div>
                    <dt>
                      <CalendarDays size={15} aria-hidden="true" />
                      Batches
                    </dt>
                    <dd>
                      <span>Date to be announced</span>
                    </dd>
                  </div>
                  <div>
                    <dt>
                      <Clock3 size={15} aria-hidden="true" />
                      Time
                    </dt>
                    <dd>
                      <span>Time to be announced</span>
                    </dd>
                  </div>
                  <div>
                    <dt>
                      <Clock3 size={15} aria-hidden="true" />
                      Length
                    </dt>
                    <dd>
                      <span>75 minutes</span>
                    </dd>
                  </div>
                  <div>
                    <dt>
                      <ShoppingBag size={15} aria-hidden="true" />
                      Price
                    </dt>
                    <dd>
                      <span>₹349 per person</span>
                    </dd>
                  </div>
                </dl>
                <a
                  className="text-link workshop-details-link"
                  href={waLink("Hello BOA Garden, I'd like the details and modules for the Crack the Case workshop.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {'View details & modules '}
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a href={waLink()} className="text-link workshop-card-cta" target="_blank" rel="noopener noreferrer">
                  <span>Join the interest list</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </div>
        <div className="workshop-family professional">
          <div className="workshop-family-heading">
            <h3>Guide, coach & encourage.</h3>
            <p>
              Practical workshops for people who help others find their next step. Explore fresh modules across regular
              batches.
            </p>
          </div>
          <div className="weekly-workshop-grid two-workshops">
            <article className="weekly-workshop-card illustrated-workshop">
              <div className="visual">
                <img
                  className="site-picture"
                  src="/images/img-19.webp"
                  alt="Young men and women explore career possibilities around an interests map."
                  decoding="async"
                />{' '}
              </div>
              <div className="workshop-card-content">
                <div className="workshop-card-top">
                  <span className="workshop-number">04</span>
                  <p className="eyebrow">CAREER GUIDANCE</p>
                </div>
                <h3>Career Guidance Workshop</h3>
                <div className="event-tags">
                  <span>Online & in-person batches</span>
                  <span>Career guides & career counsellors</span>
                </div>
                <p className="workshop-card-description">
                  Build more useful career conversations. Practise listening, exploring interests and strengths,
                  researching options and helping someone choose a realistic next step.
                </p>
                <div className="workshop-takeaway">
                  <p className="eyebrow">YOU TAKE HOME</p>
                  <p>A career-conversation framework, a sample action plan and prompts you can adapt.</p>
                </div>
                <dl className="workshop-card-details">
                  <div>
                    <dt>
                      <CalendarDays size={15} aria-hidden="true" />
                      Batches
                    </dt>
                    <dd>
                      <span>Weekend batches</span>
                    </dd>
                  </div>
                  <div>
                    <dt>
                      <Clock3 size={15} aria-hidden="true" />
                      Time
                    </dt>
                    <dd>
                      <span>Contact for timings</span>
                    </dd>
                  </div>
                  <div>
                    <dt>
                      <Clock3 size={15} aria-hidden="true" />
                      Length
                    </dt>
                    <dd>
                      <span>Half-day workshop · approximately 4 hours</span>
                    </dd>
                  </div>
                </dl>
                <a
                  className="text-link workshop-details-link"
                  href={waLink(
                    "Hello BOA Garden, I'd like the details and modules for the Career Guidance Workshop workshop.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {'View details & modules '}
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a href={waLink()} className="text-link workshop-card-cta" target="_blank" rel="noopener noreferrer">
                  <span>Contact for details</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </article>
            <article className="weekly-workshop-card illustrated-workshop">
              <div className="visual">
                <img
                  className="site-picture"
                  src="/images/img-20.webp"
                  alt="Two young men and two young women practise supportive coaching conversations together."
                  decoding="async"
                />{' '}
              </div>
              <div className="workshop-card-content">
                <div className="workshop-card-top">
                  <span className="workshop-number">05</span>
                  <p className="eyebrow">LIFE COACHING</p>
                </div>
                <h3>Life Coaching for Coaches & Parents</h3>
                <div className="event-tags">
                  <span>Online & in-person batches</span>
                  <span>Life coaches, aspiring coaches & parents</span>
                </div>
                <p className="workshop-card-description">
                  Learn practical ways to listen, ask helpful questions and support meaningful progress. Explore
                  coaching conversations for everyday life, including how parents can guide children with encouragement
                  and age-appropriate choices.
                </p>
                <div className="workshop-takeaway">
                  <p className="eyebrow">YOU TAKE HOME</p>
                  <p>Coaching conversation prompts and a simple goal-and-action planner for practice.</p>
                </div>
                <dl className="workshop-card-details">
                  <div>
                    <dt>
                      <CalendarDays size={15} aria-hidden="true" />
                      Batches
                    </dt>
                    <dd>
                      <span>Weekday & weekend batches</span>
                    </dd>
                  </div>
                  <div>
                    <dt>
                      <Clock3 size={15} aria-hidden="true" />
                      Time
                    </dt>
                    <dd>
                      <span>Contact for timings</span>
                    </dd>
                  </div>
                  <div>
                    <dt>
                      <Clock3 size={15} aria-hidden="true" />
                      Length
                    </dt>
                    <dd>
                      <span>Duration confirmed for each module</span>
                    </dd>
                  </div>
                </dl>
                <a
                  className="text-link workshop-details-link"
                  href={waLink(
                    "Hello BOA Garden, I'd like the details and modules for the Life Coaching for Coaches & Parents workshop.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {'View details & modules '}
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a href={waLink()} className="text-link workshop-card-cta" target="_blank" rel="noopener noreferrer">
                  <span>Contact for details</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </div>
        <p className="workshop-fee-note">
          Contact us for current batch dates, availability and joining details. An enquiry does not confirm a place or
          take payment.
        </p>
        <div className="workshop-experience">
          <div>
            <CircleCheck size={20} aria-hidden="true" />
            <div>
              <h4>Take part</h4>
              <p>Short demonstrations, plenty of time to try.</p>
            </div>
          </div>
          <div>
            <CircleCheck size={20} aria-hidden="true" />
            <div>
              <h4>Make progress</h4>
              <p>Encouraging feedback and another attempt.</p>
            </div>
          </div>
          <div>
            <CircleCheck size={20} aria-hidden="true" />
            <div>
              <h4>Keep exploring</h4>
              <p>Fresh themes, useful prompts and something to keep.</p>
            </div>
          </div>
        </div>
        <div className="workshop-bottom">
          <a href={waLink()} className="btn btn-navy" target="_blank" rel="noopener noreferrer">
            <span>Ask about upcoming workshops</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
