'use client';

import { useLayoutEffect, useRef } from 'react';
import { SITE } from '@/lib/site';

function useAnnouncementOffset() {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const clear = () => {
      root.style.removeProperty('--announcement-offset');
      root.removeAttribute('data-bootleg-banner');
    };

    const el = ref.current;
    if (!el) {
      clear();
      return;
    }

    const sync = () => {
      const bottom = el.getBoundingClientRect().bottom;
      const offset = Math.max(0, bottom);
      if (offset > 0) {
        root.style.setProperty('--announcement-offset', `${offset}px`);
        root.setAttribute('data-bootleg-banner', '');
      } else {
        root.style.setProperty('--announcement-offset', '0px');
        root.removeAttribute('data-bootleg-banner');
      }
    };

    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
      clear();
    };
  }, []);

  return ref;
}

export function BootlegBanner() {
  const ref = useAnnouncementOffset();
  const originals = SITE.originals.map((o, i) => (
    <span key={o.href}>
      {i > 0 ? ' & ' : null}
      <a href={o.href} target="_blank" rel="noopener noreferrer">
        {o.label}
      </a>
    </span>
  ));

  return (
    <div ref={ref} className="bootleg-banner" role="note">
      <strong className="bootleg-banner-label">⚠ bootleg alert</strong>
      <p className="bootleg-banner-copy">
        Deliberate unauthorized parody of {originals} · design stolen from{' '}
        <a href="https://tame.gg" target="_blank" rel="noopener noreferrer">
          tame.gg
        </a>
      </p>
    </div>
  );
}
