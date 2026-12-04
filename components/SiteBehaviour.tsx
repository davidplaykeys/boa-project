'use client';

import { useEffect } from 'react';

/** Small page-wide behaviours: closes dropdowns after a choice or an outside click, and handles "coming soon" links. */
export default function SiteBehaviour() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const t = e.target as HTMLElement;
      document.querySelectorAll<HTMLDetailsElement>('details.navigation-picker[open]').forEach((d) => {
        if (!d.contains(t) || t.closest('.programme-options a')) d.open = false;
      });
      if (t.closest('[data-coming-soon]')) {
        e.preventDefault();
        alert('This link will be added soon.');
      }
    }
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  return null;
}
