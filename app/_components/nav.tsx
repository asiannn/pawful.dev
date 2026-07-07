'use client';

import { useState } from 'react';
import Link from 'next/link';
import { NAV } from '@/lib/content';
import { SITE } from '@/lib/site';

export function BootlegNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <Link className="brand" href="/">
          <span className="mark">
            {SITE.brand}
            <em>{SITE.brandTld}</em>
          </span>
          <span className="sub">{SITE.bootlegSub}</span>
        </Link>
        <nav className={`nav-links${open ? ' open' : ''}`}>
          {NAV.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="nav-right">
          <span className="bootleg-stamp">clone edition</span>
          <button
            type="button"
            className="nav-burger"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
