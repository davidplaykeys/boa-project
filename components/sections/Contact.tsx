import { ArrowUpRight, MessageCircle, Plus } from 'lucide-react';
import { waLink, SITE } from '@/lib/site';
import EnquiryForm from '@/components/EnquiryForm';

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="wrap">
        <div className="contact-grid">
          <div>
            <p className="eyebrow">LET’S FIND YOUR STARTING POINT</p>
            <h2>{'A good conversation\ncan start something great.'}</h2>
            <p>Have an idea, a question or a talent you would love to explore? We would love to hear from you.</p>
            <div className="visual contact-image">
              <img
                className="site-picture"
                src="/images/img-31.webp"
                alt="Two men and two women sharing journals and reflective conversation"
                decoding="async"
              />{' '}
            </div>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-teal">
              <MessageCircle size={19} aria-hidden="true" />
              <span>Message BOA Garden</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <div className="contact-details">
              <p>{SITE.phoneDisplay}</p>
              <a href={`mailto:${SITE.email}`}>
                <span>{SITE.email}</span>
              </a>
              <p>Bengaluru · Online & in-person programmes</p>
            </div>
          </div>
          <div className="contact-form-card">
            <h3>
              <span>Send an enquiry</span>
            </h3>
            <p className="small">Prefer to leave a message here? We’ll get back to you.</p>
            <EnquiryForm />
          </div>
        </div>
        <div className="faqs">
          <h3>A few helpful answers</h3>
          <details>
            <summary>
              <span>Is Shine Club online or in person?</span>
              <Plus size={17} aria-hidden="true" />
            </summary>
            <p>
              We offer separate online and in-person batches. Check the specific batch for its age group, delivery mode,
              dates and timings. The activities are adapted to the format.
            </p>
          </details>
          <details>
            <summary>
              <span>What happens in Shine Club?</span>
              <Plus size={17} aria-hidden="true" />
            </summary>
            <p>
              Possible activities include team mysteries, strategy games, stories, photography, creative projects,
              conversation practice and talent exploration. Each batch has its own mix. You can present, design, solve,
              photograph or organise.
            </p>
          </details>
          <details>
            <summary>
              <span>How do I choose the right programme?</span>
              <Plus size={17} aria-hidden="true" />
            </summary>
            <p>
              Tell us your interests and preferred days. We can help you explore Shine Club, a Creator Studio session or
              our weekly workshops.
            </p>
          </details>
          <details>
            <summary>
              <span>Are Shine Club batches separated by age?</span>
              <Plus size={17} aria-hidden="true" />
            </summary>
            <p>Shine Club has separate batches for different age groups: children, teenagers and adults.</p>
          </details>
          <details>
            <summary>
              <span>Does Shine Club include Creator Studio access?</span>
              <Plus size={17} aria-hidden="true" />
            </summary>
            <p>
              Yes. Membership includes scheduled Creator Studio access in Bengaluru, subject to member slots and booking
              arrangements. The allowance is confirmed before joining. Private production and editing are priced
              separately. Studio sessions can also be booked independently.
            </p>
          </details>
          <details>
            <summary>
              <span>When are the weekly workshops?</span>
              <Plus size={17} aria-hidden="true" />
            </summary>
            <p>
              Our first series includes Speak With Ease (₹499), Create Your First Mini-Video (₹699) and Crack the Case
              (₹349), for adults. We plan three workshops across three days each week, with online and in-person
              (offline) batches. The format, dates, timings and location or joining link are confirmed for each event.
            </p>
          </details>
          <details>
            <summary>
              <span>What can I do at Creator Studio?</span>
              <Plus size={17} aria-hidden="true" />
            </summary>
            <p>
              Practise and record a range of talents: music and instruments, dance and drama, storytelling, art
              demonstrations, photos, videos, podcasts and presenting. Tell us your project so we can confirm a suitable
              session and setup.
            </p>
          </details>
          <details>
            <summary>
              <span>Which activity-book collection should I choose?</span>
              <Plus size={17} aria-hidden="true" />
            </summary>
            <p>
              BOA Shop has four collections: Children, Teenagers, Adults, and Children with special needs. Open any
              collection to explore its original artwork and six activity samples. Choose by interests, activity level
              and support needs. Full editions are in development; ask us about PDF and printed-copy availability.
            </p>
          </details>
          <details>
            <summary>
              <span>How do I choose the supported collection?</span>
              <Plus size={17} aria-hidden="true" />
            </summary>
            <p>
              My Little Garden uses clear choices, uncluttered pages and flexible ways to respond. Needs vary, so
              explore the samples with the child and a trusted adult or educator. Adapt the tools and pace to the
              individual; this is an activity collection, not a therapeutic programme.
            </p>
          </details>
          <details>
            <summary>
              <span>Can I buy a PDF or a printed workbook?</span>
              <Plus size={17} aria-hidden="true" />
            </summary>
            <p>
              Yes. Choose your preferred format in BOA Shop. We will confirm the current edition, price and
              availability. PDF downloads are released after payment is confirmed; printed copies and boxes have
              delivery arranged with you.
            </p>
          </details>
          <details>
            <summary>
              <span>Do I need to use WhatsApp?</span>
              <Plus size={17} aria-hidden="true" />
            </summary>
            <p>
              No. You can submit the enquiry form directly on this website. WhatsApp is available if you prefer to chat.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
