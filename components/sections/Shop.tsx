import Link from 'next/link';
import { ArrowUpRight, BookOpen, Download, Gift, Package } from 'lucide-react';
import { waLink } from '@/lib/site';

export default function Shop() {
  return (
    <section id="shop" className="section shop">
      <div className="wrap">
        <div className="shop-heading">
          <div>
            <p className="eyebrow">BOA SHOP</p>
            <h2>{'A little less scrolling.\nA little more discovering.'}</h2>
            <p className="subtext">
              Four activity-book collections. Four worlds to explore. Discover story missions, curious puzzles and room
              for your own ideas — with a gentle, supported collection for children with special needs. Choose PDF or
              print.
            </p>
          </div>
          <div className="visual">
            <img
              className="site-picture"
              src="/images/img-21.webp"
              alt="Children’s and adult activity workbooks with creative materials"
              decoding="async"
            />{' '}
          </div>
        </div>
        <div className="shop-formats">
          <div>
            <Download aria-hidden="true" />
            <div>
              <h4>PDF workbook</h4>
              <p>Print at home. Download after payment is confirmed.</p>
            </div>
          </div>
          <div>
            <BookOpen aria-hidden="true" />
            <div>
              <h4>Printed copy</h4>
              <p>Ready for the table. Delivery options confirmed with you.</p>
            </div>
          </div>
          <div>
            <Gift aria-hidden="true" />
            <div>
              <h4>Activity box</h4>
              <p>Hands-on discoveries, for yourself or a thoughtful gift.</p>
            </div>
          </div>
        </div>
        <div className="collection-heading">
          <h3>Find your kind of discovery.</h3>
          <p>
            Explore by interests, age group and support needs. Open a collection to see samples and available formats.
          </p>
        </div>
        <div className="shop-collections" aria-label="Browse Shop collections">
          <article className="collection-card collection-children-resources">
            <div className="collection-art">
              <Link href="/shop/#child-workbook" aria-label="Explore Children">
                <div className="visual">
                  <img
                    className="site-picture"
                    src="/images/img-22.webp"
                    alt="Two young explorers approaching a post office on a floating garden island"
                    decoding="async"
                  />{' '}
                </div>
              </Link>
            </div>
            <div className="collection-card-copy">
              <p className="eyebrow">Children</p>
              <h3>Little explorers. Big ideas.</h3>
              <p>Story-led activity books, curious puzzles and hands-on discoveries for children.</p>
              <Link href="/shop/#child-workbook" className="text-link">
                <span>Explore collection</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </article>
          <article className="collection-card collection-teen-resources">
            <div className="collection-art">
              <Link href="/shop/#teen-workbook" aria-label="Explore Teenagers">
                <div className="visual">
                  <img
                    className="site-picture"
                    src="/images/img-23.webp"
                    alt="Teenage explorers at a rooftop observatory with a glowing antenna and drone"
                    decoding="async"
                  />{' '}
                </div>
              </Link>
            </div>
            <div className="collection-card-copy">
              <p className="eyebrow">Teenagers</p>
              <h3>A challenge worth getting into.</h3>
              <p>Mysteries, creative missions and activity books for curious teenage minds.</p>
              <Link href="/shop/#teen-workbook" className="text-link">
                <span>Explore collection</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </article>
          <article className="collection-card collection-adult-resources">
            <div className="collection-art">
              <Link href="/shop/#adult-workbook" aria-label="Explore Adults">
                <div className="visual">
                  <img
                    className="site-picture"
                    src="/images/img-24.webp"
                    alt="An intricate coastal garden with patterned terraces, arches and a reading pavilion"
                    decoding="async"
                  />{' '}
                </div>
              </Link>
            </div>
            <div className="collection-card-copy">
              <p className="eyebrow">Adults</p>
              <h3>Creative breaks for grown-ups</h3>
              <p>Activity books, puzzles and creative challenges for a little time to yourself.</p>
              <Link href="/shop/#adult-workbook" className="text-link">
                <span>Explore collection</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </article>
          <article className="collection-card collection-supported-learning">
            <div className="collection-art">
              <Link href="/shop/#supported-workbook" aria-label="Explore Supported Learning">
                <div className="visual">
                  <img
                    className="site-picture"
                    src="/images/img-25.webp"
                    alt="A child watering a sunflower beside a blue butterfly on a calm ivory background"
                    decoding="async"
                  />{' '}
                </div>
              </Link>
            </div>
            <div className="collection-card-copy">
              <p className="eyebrow">Supported Learning</p>
              <h3>Discover at your own pace.</h3>
              <p>Activity books and hands-on resources for children with special needs.</p>
              <Link href="/shop/#supported-workbook" className="text-link">
                <span>Explore collection</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
        <div className="product-grid">
          <article id="child-workbook" data-resource-id="child-workbook" className="product-card">
            <div className="product-image-button" aria-label="Explore The Cloud Post Office">
              <div className="visual">
                <img
                  className="site-picture"
                  src="/images/img-22.webp"
                  alt="Two young explorers approaching a post office on a floating garden island"
                  decoding="async"
                />{' '}
              </div>
            </div>
            <div className="product-body">
              <span className="eyebrow">Children</span>
              <h3>The Cloud Post Office</h3>
              <p className="product-subtitle">Children’s story-led activity books</p>
              <p>
                Deliver cloud mail, solve a post-house word-lock and invent a flying postcard. A playful adventure with
                space for your own ideas.
              </p>
              <div className="format-tags">
                <span>
                  <Download size={12} aria-hidden="true" />
                  {' PDF'}
                </span>
                <span>
                  <Package size={12} aria-hidden="true" />
                  Printed copy
                </span>
              </div>
              <a
                href={waLink("Hello BOA Garden, I'd like to see samples of The Cloud Post Office.")}
                className="product-action"
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore 7 samples
                <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </div>
          </article>
          <article id="teen-workbook" data-resource-id="teen-workbook" className="product-card">
            <div className="product-image-button" aria-label="Explore The Midnight Signal">
              <div className="visual">
                <img
                  className="site-picture"
                  src="/images/img-23.webp"
                  alt="Teenage explorers at a rooftop observatory with a glowing antenna and drone"
                  decoding="async"
                />{' '}
              </div>
            </div>
            <div className="product-body">
              <span className="eyebrow">Teenagers</span>
              <h3>The Midnight Signal</h3>
              <p className="product-subtitle">Teenagers’ mystery activity books</p>
              <p>
                Decode a rooftop message, reconnect the signal and choose your mission kit. Logic, wordplay and creative
                decisions inside one imagined world.
              </p>
              <div className="format-tags">
                <span>
                  <Download size={12} aria-hidden="true" />
                  {' PDF'}
                </span>
                <span>
                  <Package size={12} aria-hidden="true" />
                  Printed copy
                </span>
              </div>
              <a
                href={waLink("Hello BOA Garden, I'd like to see samples of The Midnight Signal.")}
                className="product-action"
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore 7 samples
                <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </div>
          </article>
          <article id="adult-workbook" data-resource-id="adult-workbook" className="product-card">
            <div className="product-image-button" aria-label="Explore The Quiet Atlas">
              <div className="visual">
                <img
                  className="site-picture"
                  src="/images/img-24.webp"
                  alt="An intricate coastal garden with patterned terraces, arches and a reading pavilion"
                  decoding="async"
                />{' '}
              </div>
            </div>
            <div className="product-body">
              <span className="eyebrow">Adults</span>
              <h3>The Quiet Atlas</h3>
              <p className="product-subtitle">Adults’ creative activity books</p>
              <p>
                Wander through garden puzzles, untangle a small mystery and design your own escape. An unhurried mix of
                thinking and making.
              </p>
              <div className="format-tags">
                <span>
                  <Download size={12} aria-hidden="true" />
                  {' PDF'}
                </span>
                <span>
                  <Package size={12} aria-hidden="true" />
                  Printed copy
                </span>
              </div>
              <a
                href={waLink("Hello BOA Garden, I'd like to see samples of The Quiet Atlas.")}
                className="product-action"
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore 7 samples
                <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </div>
          </article>
          <article id="supported-workbook" data-resource-id="supported-workbook" className="product-card">
            <div className="product-image-button" aria-label="Explore My Little Garden">
              <div className="visual">
                <img
                  className="site-picture"
                  src="/images/img-25.webp"
                  alt="A child watering a sunflower beside a blue butterfly on a calm ivory background"
                  decoding="async"
                />{' '}
              </div>
            </div>
            <div className="product-body">
              <span className="eyebrow">Children with special needs</span>
              <h3>My Little Garden</h3>
              <p className="product-subtitle">Supported activity books for children</p>
              <p>
                Clear visual choices, matching, a simple route and open-ended mark-making. Explore at the child’s pace,
                with a trusted adult if helpful.
              </p>
              <div className="format-tags">
                <span>
                  <Download size={12} aria-hidden="true" />
                  {' PDF'}
                </span>
                <span>
                  <Package size={12} aria-hidden="true" />
                  Printed copy
                </span>
              </div>
              <a
                href={waLink("Hello BOA Garden, I'd like to see samples of My Little Garden.")}
                className="product-action"
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore 7 samples
                <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </div>
          </article>
          <article id="activity-box" data-resource-id="activity-box" className="product-card product-box">
            <div className="product-image-button" aria-label="Explore Open a Little Wonder">
              <div className="visual">
                <img className="site-picture" src="/images/img-26.webp" alt="Weekend wonder kit" decoding="async" />{' '}
              </div>
            </div>
            <div className="product-body">
              <span className="eyebrow">Children · Teenagers · Adults</span>
              <h3>Open a Little Wonder</h3>
              <p className="product-subtitle">Activity boxes · three editions</p>
              <p>
                Choose a children’s, teenagers’ or adults’ edition. Explore hands-on themed activities and ask about
                current contents, levels and gifting options.
              </p>
              <div className="format-tags">
                <span>
                  <Package size={12} aria-hidden="true" />
                  Activity box
                </span>
              </div>
              <a
                href={waLink("Hello BOA Garden, I'd like to know the price of the Open a Little Wonder activity box.")}
                className="product-action"
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore & request price
                <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
        <p className="shop-note">
          Open a collection to see its artwork and six activity samples. Full editions are in development. We’ll confirm
          contents, price and availability before you order.
        </p>
      </div>
    </section>
  );
}
