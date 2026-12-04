'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Menu } from 'lucide-react';
import { SITE } from '@/lib/site';

const NAV = [
  { href: '/shine-club/', label: 'Shine Club' },
  { href: '/creator-studio/', label: 'Creator Studio' },
  { href: '/workshops/', label: 'Workshops' },
];

const SHOP_LINKS = [
  { href: '/shop/#child-workbook', label: 'Children' },
  { href: '/shop/#teen-workbook', label: 'Teenagers' },
  { href: '/shop/#adult-workbook', label: 'Adults' },
  { href: '/shop/#supported-workbook', label: 'Supported Learning' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => pathname === href || pathname === href.replace(/\/$/, '');

  // close the mobile menu after navigating
  useEffect(() => setOpen(false), [pathname]);

  const navLink = (href: string, label: string) => (
    <Link
      key={href}
      href={href}
      className={isActive(href) ? 'active' : undefined}
      aria-current={isActive(href) ? 'page' : undefined}
    >
      <span>{label}</span>
    </Link>
  );

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link href="/" className="wordmark">
          <span>{SITE.name}</span>
          <small>{SITE.tagline}</small>
        </Link>
        <nav className={`nav-links${open ? ' mobile-open' : ''}`} aria-label="Main navigation">
          {NAV.map((n) => navLink(n.href, n.label))}
          <details
            className={`navigation-picker shop-picker header-shop-picker${isActive('/shop/') ? ' active' : ''}`}
            name="boa-navigation"
          >
            <summary className="shop-nav-summary">
              <span>BOA Shop</span>
              <ChevronDown size={16} aria-hidden="true" />
            </summary>
            <nav className="programme-options shop-options" aria-label="Choose a Shop collection">
              {SHOP_LINKS.map((s) => (
                <Link key={s.href} href={s.href}>
                  <strong>{s.label}</strong>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              ))}
              <Link className="shop-view-all" href="/shop/">
                <strong>View All Shop</strong>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </nav>
          </details>
          {navLink('/our-story/', 'Our story')}
          <Link
            href="/contact/"
            className={`nav-cta${isActive('/contact/') ? ' active' : ''}`}
            aria-current={isActive('/contact/') ? 'page' : undefined}
          >
            <span>Let’s talk</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </nav>
        <button
          className="mobile-toggle icon-btn"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Menu aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
