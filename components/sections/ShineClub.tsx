import { ArrowUpRight, Check, ChevronDown, Sparkles } from 'lucide-react';
import { waLink } from '@/lib/site';

export default function ShineClub() {
  return (
    <section id="programmes" className="section programmes">
      <div className="wrap">
        <div className="section-heading">
          <p className="eyebrow">BOA SHINE CLUB</p>
          <h2>{'Find your people.\nExplore your possibilities.'}</h2>
          <p className="subtext">Play, create, connect and grow through interests you enjoy.</p>
        </div>
        <div className="shine-welcome">
          <div>
            <p className="eyebrow">MORE WAYS TO SHINE</p>
            <h3>Your interests belong here.</h3>
            <p>
              Solve a mystery. Tell a story. Make a video. Design a game. Explore art, music, movement and the interests
              you love — with space to build confidence, communication and everyday skills.
            </p>
          </div>
          <div>
            <ul className="benefits">
              <li>
                <Check size={17} aria-hidden="true" />
                <span>Fresh challenges & creative projects</span>
              </li>
              <li>
                <Check size={17} aria-hidden="true" />
                <span>Encouragement, connection & practical skills</span>
              </li>
              <li>
                <Check size={17} aria-hidden="true" />
                <span>Creator Studio access with membership</span>
              </li>
            </ul>
            <a href={waLink()} className="btn btn-navy" target="_blank" rel="noopener noreferrer">
              <span>Find my Shine Club batch</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="shine-interest-grid">
          <article className="shine-interest-card">
            <div className="visual">
              <img
                className="site-picture"
                src="/images/img-02.webp"
                alt="Two boys and two girls build a miniature garden world together"
                decoding="async"
              />{' '}
            </div>
            <div className="age-moments">
              <figure>
                <div className="visual">
                  <img
                    className="site-picture"
                    src="/images/img-03.webp"
                    alt="A boy explores a tabletop mystery with a magnifying glass and wooden puzzles"
                    decoding="async"
                  />{' '}
                </div>
                <figcaption>
                  <span>Follow a clue.</span>
                </figcaption>
              </figure>
              <figure>
                <div className="visual">
                  <img
                    className="site-picture"
                    src="/images/img-04.webp"
                    alt="A girl explores a tabletop mystery with a magnifying glass and wooden puzzles"
                    decoding="async"
                  />{' '}
                </div>
                <figcaption>
                  <span>Make a discovery.</span>
                </figcaption>
              </figure>
            </div>
            <div className="shine-interest-body">
              <h3>Children</h3>
              <p className="interest-lead">Curiosity becomes an adventure.</p>
              <ul>
                <li>
                  <Sparkles size={14} aria-hidden="true" />
                  <span>Treasure missions & picture-story games</span>
                </li>
                <li>
                  <Sparkles size={14} aria-hidden="true" />
                  <span>Build miniature worlds & invent board games</span>
                </li>
                <li>
                  <Sparkles size={14} aria-hidden="true" />
                  <span>Puppet interviews, art & playful performance</span>
                </li>
              </ul>
            </div>
          </article>
          <article className="shine-interest-card">
            <div className="visual">
              <img
                className="site-picture"
                src="/images/img-05.webp"
                alt="Two teenage boys and two teenage girls build a playful cardboard prototype together."
                decoding="async"
              />{' '}
            </div>
            <div className="age-moments">
              <figure>
                <div className="visual">
                  <img
                    className="site-picture"
                    src="/images/img-06.webp"
                    alt="A teenage boy explores photography using a camera and creative objects in a garden studio."
                    decoding="async"
                  />{' '}
                </div>
                <figcaption>
                  <span>Find your perspective.</span>
                </figcaption>
              </figure>
              <figure>
                <div className="visual">
                  <img
                    className="site-picture"
                    src="/images/img-07.webp"
                    alt="A teenage girl explores photography using a camera and creative objects in a garden studio."
                    decoding="async"
                  />{' '}
                </div>
                <figcaption>
                  <span>Tell a visual story.</span>
                </figcaption>
              </figure>
            </div>
            <div className="shine-interest-body">
              <h3>Teenagers</h3>
              <p className="interest-lead">Your ideas. Your team. Your next creation.</p>
              <ul>
                <li>
                  <Sparkles size={14} aria-hidden="true" />
                  <span>Team mysteries & strategy challenges</span>
                </li>
                <li>
                  <Sparkles size={14} aria-hidden="true" />
                  <span>Phone photography, comics & short videos</span>
                </li>
                <li>
                  <Sparkles size={14} aria-hidden="true" />
                  <span>Creative pitches, interviews & talent projects</span>
                </li>
              </ul>
            </div>
          </article>
          <article className="shine-interest-card">
            <div className="visual">
              <img
                className="site-picture"
                src="/images/img-08.webp"
                alt="Strategy & social play with men and women creating together"
                decoding="async"
              />{' '}
            </div>
            <div className="age-moments">
              <figure>
                <div className="visual">
                  <img
                    className="site-picture"
                    src="/images/img-09.webp"
                    alt="Record your creativity with a young man"
                    decoding="async"
                  />{' '}
                </div>
                <figcaption>
                  <span>Bring an idea to life.</span>
                </figcaption>
              </figure>
              <figure>
                <div className="visual">
                  <img
                    className="site-picture"
                    src="/images/img-10.webp"
                    alt="Speak with confidence with a young woman"
                    decoding="async"
                  />{' '}
                </div>
                <figcaption>
                  <span>Share what matters.</span>
                </figcaption>
              </figure>
            </div>
            <div className="shine-interest-body">
              <h3>Adults</h3>
              <p className="interest-lead">Make time for an interest — and good company.</p>
              <ul>
                <li>
                  <Sparkles size={14} aria-hidden="true" />
                  <span>Social games, puzzles & storytelling circles</span>
                </li>
                <li>
                  <Sparkles size={14} aria-hidden="true" />
                  <span>Photography, writing & personal projects</span>
                </li>
                <li>
                  <Sparkles size={14} aria-hidden="true" />
                  <span>Conversation practice, mini interviews & talents</span>
                </li>
              </ul>
            </div>
          </article>
        </div>
        <div className="shine-batch-note">
          <p>Separate batches for children, teenagers and adults.</p>
          <p className="small">
            These are examples of possible activities. Each batch has its own mix, adapted to its members.
          </p>
        </div>
        <div className="shine-rhythm">
          <div className="rhythm-heading">
            <h3>A fresh reason to come back.</h3>
            <p>A sample four-session journey — with new themes, choices and challenges each month.</p>
          </div>
          <div className="rhythm-grid">
            <div>
              <span className="rhythm-number">01</span>
              <h4>Play & solve</h4>
              <p>Tackle a team mystery or strategy challenge.</p>
            </div>
            <div>
              <span className="rhythm-number">02</span>
              <h4>Make & create</h4>
              <p>Bring a story, image, game or idea to life.</p>
            </div>
            <div>
              <span className="rhythm-number">03</span>
              <h4>Connect & express</h4>
              <p>Try conversations, interviews or hosting.</p>
            </div>
            <div>
              <span className="rhythm-number">04</span>
              <h4>Share & celebrate</h4>
              <p>Show a creation, demonstrate a skill or help your team.</p>
            </div>
          </div>
          <p className="shine-choice">
            Present, design, solve, photograph or organise. Choose a meaningful role that suits you.
          </p>
        </div>
        <details className="shine-plans">
          <summary>
            <span>Explore membership & trial options</span>
            <ChevronDown size={20} aria-hidden="true" />
          </summary>
          <div className="shine-plans-content">
            <p className="plan-intro">
              Launch prices per person. Four weekly sessions per month. Upcoming batches, age groups and start dates are
              confirmed on enquiry.
            </p>
            <div className="shine-plan-grid">
              <article className="shine-plan">
                <p className="eyebrow">Online</p>
                <h3>Live online batch</h3>
                <div className="plan-price">
                  <span>₹1,499</span>
                  <small>per month</small>
                </div>
                <p>4 guided sessions · approximately 60–75 minutes each</p>
                <p className="plan-trial">Try one session for ₹299</p>
                <p className="small">Upcoming batch · dates & timings to be announced</p>
                <a href={waLink()} className="btn btn-navy" target="_blank" rel="noopener noreferrer">
                  <span>Ask about this batch</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </article>
              <article className="shine-plan">
                <p className="eyebrow">In person</p>
                <h3>Bengaluru studio batch</h3>
                <div className="plan-price">
                  <span>₹2,499</span>
                  <small>per month</small>
                </div>
                <p>4 guided sessions · approximately 90 minutes each · basic materials included</p>
                <p className="plan-trial">Try one session for ₹499</p>
                <p className="small">Upcoming batch · dates & timings to be announced</p>
                <a href={waLink()} className="btn btn-navy" target="_blank" rel="noopener noreferrer">
                  <span>Ask about this batch</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </article>
            </div>
            <p className="plan-footnote">
              Membership includes scheduled Creator Studio access in Bengaluru, subject to member slots and booking
              arrangements. We’ll confirm the allowance before you join. Private production and editing are priced
              separately.
            </p>
          </div>
        </details>
        <p className="shine-detail">
          Choose a batch that suits your interests and schedule. Its age group, delivery mode, dates and timings are
          confirmed before you join.
        </p>
      </div>
    </section>
  );
}
