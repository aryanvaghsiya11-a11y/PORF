'use client';

import { useEffect, useRef, useState } from 'react';

const links = ['About', 'Projects', 'Skills', 'Experience', 'Contact'];

export default function Navigation() {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [motion, setMotion] = useState(true);
  const [reduced, setReduced] = useState(false);
  const menu = useRef<HTMLDetailsElement>(null);
  const preference = useRef(true);

  function toggleMotion() {
    const next = motion ? 'off' : 'on';
    preference.current = !motion;
    setMotion(!motion);
    document.documentElement.dataset.motion = next;
    try { localStorage.setItem('altitude:motion', next); } catch { /* Session only. */ }
  }

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    try { preference.current = localStorage.getItem('altitude:motion') !== 'off'; } catch { /* Storage is optional. */ }
    const sync = () => {
      const enabled = preference.current && !query.matches;
      setReduced(query.matches);
      setMotion(enabled);
      document.documentElement.dataset.motion = enabled ? 'on' : 'off';
    };
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const chapters = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'));
    function update() {
      setScrolled(window.scrollY > 32);
      const current = chapters.filter(section => section.getBoundingClientRect().top <= innerHeight * 0.35).pop();
      setActive(current?.id ?? 'home');
    }
    function dismiss(event: KeyboardEvent) {
      if (event.key === 'Escape' && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector('summary')?.focus();
      }
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('keydown', dismiss);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('keydown', dismiss);
    };
  }, []);

  const destinations = links.map(label => {
    const id = label.toLowerCase();
    return <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>{label}</a>;
  });
  const resume = <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">Résumé <span aria-hidden="true">↗</span></a>;

  return (
    <header className={scrolled ? 'mast raised' : 'mast'}>
      <a href="#home" aria-label="Aryan Vaghasiya, home" className="mark">
        <svg viewBox="0 0 66 36" width="56" height="32" fill="currentColor" aria-hidden="true">
          <path d="M0 33 22 2l19 28L59 3h6L43 35h-5L20 9 6 33Z" />
          <path d="m12 33 10-15 10 15-10-7ZM28 2h7l7 11L49 3h5L41 22Z" />
        </svg>
      </a>
      <nav className="wide" aria-label="Chapters">{destinations}</nav>
      <div className="controls">
        <button id="motion" type="button" onClick={toggleMotion} disabled={reduced} aria-label="Landscape motion" aria-pressed={motion} title={reduced ? 'Reduced motion enabled on your device' : 'Toggle landscape motion'}>
          <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" fill="none" strokeWidth="1.5" aria-hidden="true">
            <path d="M2 8v4m4-8v12m4-15v18m4-14v10m4-7v4" />
            {!motion && <path d="M1 19 19 1" />}
          </svg>
          Motion {motion ? 'on' : 'off'}
        </button>
        <div className="wide">{resume}</div>
        <details className="compact" ref={menu} onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
        }}>
          <summary>Menu</summary>
          <nav aria-label="Chapters" onClick={() => { if (menu.current) menu.current.open = false; }}>
            {destinations}{resume}
          </nav>
        </details>
      </div>
    </header>
  );
}
