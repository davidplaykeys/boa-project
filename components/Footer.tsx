'use client';

import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { SITE, waLink } from '@/lib/site';

export default function Footer() {
  return (
    <>
      <footer>
        <div className="wrap footer-top">
          <div className="wordmark">
            <span>{SITE.name}</span>
            <small>{SITE.tagline}</small>
          </div>
          <p>A little joy. A meaningful direction.</p>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="footer-wa">
            <span>Message BOA Garden</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="wrap footer-bottom">
          <small>BOA Garden. Made for growth, creativity and connection.</small>
          <div>
            <button onClick={() => alert(SITE.privacy)}>Privacy</button>
          </div>
        </div>
      </footer>
      <a
        className="floating-wa"
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message BOA Garden on WhatsApp"
      >
        <MessageCircle size={23} aria-hidden="true" />
      </a>
    </>
  );
}
