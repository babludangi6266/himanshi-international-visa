import { useEffect } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

function hasScrollableParent(el: EventTarget | null): boolean {
  let node = el instanceof HTMLElement ? el : null;
  while (node && node !== document.documentElement) {
    if (node.tagName === 'TEXTAREA' || node.tagName === 'SELECT') return true;
    const style = getComputedStyle(node);
    const canScrollY = (style.overflowY === 'auto' || style.overflowY === 'scroll') && node.scrollHeight > node.clientHeight;
    if (canScrollY) return true;
    node = node.parentElement;
  }
  return false;
}

/** Provides silky inertial wheel/anchor scrolling and a Framer Motion top scroll-progress bar. */
export default function SmoothScroll() {
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    if (still) return;

    let current = window.scrollY;
    let target = window.scrollY;
    let raf = 0;
    let lastTime = 0;
    let active = false;

    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const clamp = (v: number) => Math.min(maxScroll(), Math.max(0, v));

    const stop = () => {
      active = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      current = window.scrollY;
      target = window.scrollY;
    };

    const tick = (now: number) => {
      if (!active) return;
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
      lastTime = now;

      const alpha = 1 - Math.exp(-11 * dt);
      current += (target - current) * alpha;

      if (Math.abs(target - current) < 0.6) {
        window.scrollTo(0, target);
        stop();
        return;
      }

      window.scrollTo(0, current);
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (active) return;
      active = true;
      lastTime = 0;
      current = window.scrollY;
      raf = requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey || e.defaultPrevented) return;
      if (hasScrollableParent(e.target)) return;

      const delta = e.deltaMode === 1 ? e.deltaY * 36 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
      if (!delta) return;

      e.preventDefault();
      if (!active) {
        current = window.scrollY;
        target = window.scrollY;
      }
      target = clamp(target + delta);
      start();
    };

    const onAnchorClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href*="#"]');
      if (!link) return;
      const url = new URL(link.href, location.href);
      if (url.pathname !== location.pathname || !url.hash) return;
      const dest = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!dest) return;

      e.preventDefault();
      history.pushState(null, '', url.hash);
      current = window.scrollY;
      target = clamp(dest.getBoundingClientRect().top + window.scrollY - 88);
      start();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) stop();
    };

    const onNativeScroll = () => {
      if (!active) {
        current = window.scrollY;
        target = window.scrollY;
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', stop, { passive: true });
    window.addEventListener('keydown', onKeyDown, { passive: true });
    window.addEventListener('scroll', onNativeScroll, { passive: true });
    document.addEventListener('click', onAnchorClick);

    return () => {
      stop();
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', stop);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onNativeScroll);
      document.removeEventListener('click', onAnchorClick);
    };
  }, [still]);

  if (still) return null;

  return <motion.div className="scroll-bar" style={{ scaleX }} aria-hidden="true" />;
}

