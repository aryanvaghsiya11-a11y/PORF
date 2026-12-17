'use client';

import { useEffect, useRef } from 'react';
import { chapterAt } from './terrain';
import styles from './landscape.module.css';

const sky = [
  ['#39818c', '#ffca9f'], ['#6493a7', '#f9e0c6'], ['#347b98', '#c1dddf'],
  ['#080f29', '#384669'], ['#212752', '#ed9579'], ['#83495d', '#ffac71'],
];

export default function Landscape() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = ref.current!;
    const root = document.documentElement;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const dataSaver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const chapters = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'));
    let world: ReturnType<typeof import('./world').createWorld> | undefined;
    let stops: number[] = [];
    let frame = 0, target = 0, focus = 0, generation = 0;

    function render() {
      frame = 0;
      if (!world || document.hidden) return;
      const t = chapterAt(scrollY, stops, innerHeight);
      const i = Math.min(sky.length - 2, Math.floor(t));
      const mix = (j: number) => `color-mix(in srgb, ${sky[i][j]}, ${sky[i + 1][j]} ${(t - i) * 100}%)`;
      host.style.setProperty('--zenith', mix(0));
      host.style.setProperty('--horizon', mix(1));
      host.style.setProperty('--sun', `${30 - 12 * Math.sin(t * 1.05)}%`);
      host.style.setProperty('--night', String(Math.max(0, 1 - Math.abs(t - 3))));
      host.style.setProperty('--work', String(Math.max(0, 1 - Math.abs(t - 2))));
      focus += (target - focus) * .115;
      host.style.setProperty('--peak', `${72 + focus * 12}%`);
      world.draw(t, focus);
      host.dataset.live = 'true';
      if (Math.abs(target - focus) > .001) schedule();
    }
    function schedule() {
      if (world && !frame && !document.hidden) frame = requestAnimationFrame(render);
    }
    function measure() {
      stops = chapters.map(el => Math.min(el.getBoundingClientRect().top + scrollY, root.scrollHeight - innerHeight));
      world?.resize();
      schedule();
    }
    function select(event: Event) {
      target = (event as CustomEvent<number>).detail - 1;
      schedule();
    }
    function reset() {
      generation++;
      cancelAnimationFrame(frame);
      frame = 0;
      world?.dispose();
      world = undefined;
      delete host.dataset.live;
    }
    async function setup() {
      reset();
      const id = generation;
      if (root.dataset.motion === 'off' || motion.matches || dataSaver || !window.WebGL2RenderingContext) return;
      try {
        const { createWorld } = await import('./world');
        if (generation !== id) return;
        world = createWorld(host);
        measure();
      } catch {
        if (id === generation) reset();
      }
    }
    const resize = new ResizeObserver(measure);
    chapters.forEach(el => resize.observe(el));
    const toggle = new MutationObserver(setup);
    toggle.observe(root, {attributes: true, attributeFilter: ['data-motion']});
    window.addEventListener('scroll', schedule, {passive:true});
    window.addEventListener('resize', measure);
    window.addEventListener('altitude:project', select);
    document.addEventListener('visibilitychange', schedule);
    motion.addEventListener('change', setup);
    host.addEventListener('webglcontextlost', reset, true);
    setup();
    return () => {
      reset();
      resize.disconnect();
      toggle.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
      window.removeEventListener('altitude:project', select);
      document.removeEventListener('visibilitychange', schedule);
      motion.removeEventListener('change', setup);
      host.removeEventListener('webglcontextlost', reset, true);
    };
  }, []);
  return <div ref={ref} id="landscape" className={styles.sky} aria-hidden="true">
    <div className={styles.stars} />
    <div className={styles.sun} />
    <div className={styles.poster} />
    <div className={styles.beacon} />
  </div>;
}
