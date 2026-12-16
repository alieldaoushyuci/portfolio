'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

const PAGE_MARKS = {
  '/': { label: 'Home', angle: 0 },
  '/about': { label: 'About', angle: 45 },
  '/education': { label: 'Education', angle: 90 },
  '/experience': { label: 'Experience', angle: 135 },
  '/involvement': { label: 'Involvement', angle: 180 },
  '/projects': { label: 'Projects', angle: 225 },
};

export default function SiteCompass() {
  const pathname = (usePathname() || '/').replace(/\/+$/, '') || '/';
  const [section, setSection] = useState(null);

  useEffect(() => {
    if (pathname !== '/about') {
      setSection(null);
      return;
    }

    const article = document.querySelector('.about-page > article');
    if (!article) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const sections = Array.from(article.children)
        .filter((node) => node.matches('section.interest[id]') && !node.hidden)
        .map((node) => ({
          id: node.id,
          label: node.dataset.compassLabel || node.querySelector('.interest-head h3')?.textContent?.trim(),
          bounds: node.getBoundingClientRect(),
        }))
        .filter(({ label, bounds }) => label && bounds.height > 0);

      // Sample the upper third of the viewport, not the largest visible section.
      // At the end of the page, a short final section may never reach that line.
      const anchor = window.innerHeight / 3;
      const pageEnd = document.documentElement.scrollHeight - window.innerHeight;
      const atEnd = pageEnd > 0 && window.scrollY >= pageEnd - 2;
      const last = sections.at(-1);
      const index = atEnd && last && last.bounds.top < window.innerHeight && last.bounds.bottom > 0
        ? sections.length - 1
        : sections.findLastIndex(({ bounds }) => bounds.top <= anchor);
      const next = index < 0 ? null : {
        id: sections[index].id,
        label: sections[index].label,
        angle: sections.length === 1 ? 90 : 30 + index * 120 / (sections.length - 1),
      };

      setSection((prev) =>
        prev?.id === next?.id && prev?.label === next?.label && prev?.angle === next?.angle
          ? prev
          : next
      );
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);
    window.addEventListener('pageshow', schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(article);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
      window.removeEventListener('pageshow', schedule);
      observer.disconnect();
    };
  }, [pathname]);

  const page = pathname === '/about' && section
    ? section
    : PAGE_MARKS[pathname] || PAGE_MARKS['/'];

  return (
    <div className="site-compass" aria-hidden="true">
      <div
        className="site-compass-dial"
        style={{ transform: `rotate(${page.angle}deg)` }}
      >
        <span className="site-compass-needle" />
      </div>
      <span className="site-compass-mark">AE</span>
      <span className="site-compass-label">{page.label}</span>
    </div>
  );
}
