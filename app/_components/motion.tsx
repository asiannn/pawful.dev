'use client';

import { useEffect } from 'react';

/** Portal motion engine — ported from tame.gg */
export function BootlegMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.tg-site');
    if (!root) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const cleanups: Array<() => void> = [];

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('in');
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -7% 0px' },
      );
      root.querySelectorAll('.reveal, .pop').forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    }

    const nav = root.querySelector<HTMLElement>('.nav');
    if (nav) {
      let last = 0;
      const onScroll = () => {
        const y = window.scrollY;
        nav.classList.toggle('scrolled', y > 24);
        if (y > 320 && y > last + 4) nav.classList.add('hide');
        else if (y < last - 4) nav.classList.remove('hide');
        last = y;
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
      cleanups.push(() => window.removeEventListener('scroll', onScroll));
    }

    root.querySelectorAll<HTMLElement>('.card, .glass-glare, .glass').forEach((el) => {
      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%');
        el.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%');
      };
      el.addEventListener('pointermove', onMove);
      cleanups.push(() => el.removeEventListener('pointermove', onMove));
    });

    if (!fine || reduce) {
      return () => cleanups.forEach((fn) => fn());
    }

    root.querySelectorAll<HTMLElement>('.btn, .mag, .card .arrow').forEach((el) => {
      const strength = el.classList.contains('arrow') ? 0.3 : el.classList.contains('btn') ? 0.09 : 0.18;
      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * strength;
        const y = (e.clientY - (r.top + r.height / 2)) * strength;
        el.style.transform = `translate(${x}px,${y}px)`;
      };
      const onLeave = () => {
        el.style.transform = '';
      };
      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', onLeave);
      cleanups.push(() => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', onLeave);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
