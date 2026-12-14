import { useEffect } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { PlaneShape } from './Plane';

export type Shot = { src?: string; srcSet?: string; alt: string; label: string };
type Pt = [number, number];

// The route is a curve that climbs, then levels out. Coordinates are in the 600 x 560 box of the scene.
const ROUTES: Record<string, [Pt, Pt, Pt]> = {
  home: [[-80, 430], [300, 110], [480, 110]],
  inner: [[-80, 380], [280, 100], [440, 100]],
};
const ARCHES: Record<string, { x: number; w: number; h: number; b: number; depth: number }[]> = {
  home: [{ x: 3, w: 29, h: 56, b: 4, depth: 26 }, { x: 34, w: 31, h: 76, b: 8, depth: 52 }, { x: 67, w: 29, h: 48, b: 0, depth: 14 }],
  inner: [{ x: 12, w: 37, h: 62, b: 4, depth: 20 }, { x: 52, w: 35, h: 80, b: 10, depth: 42 }],
};

const at = (t: number, [a, b, c]: [Pt, Pt, Pt]): Pt => {
  const u = 1 - t;
  return [u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]];
};
const heading = (t: number, [a, b, c]: [Pt, Pt, Pt]) => {
  const dx = 2 * (1 - t) * (b[0] - a[0]) + 2 * t * (c[0] - b[0]);
  const dy = 2 * (1 - t) * (b[1] - a[1]) + 2 * t * (c[1] - b[1]);
  return (Math.atan2(dy, dx) * 180) / Math.PI + 90;
};

export default function HeroScene({ shots, variant = 'home' }: { shots: Shot[]; variant?: 'home' | 'inner' }) {
  const still = useReducedMotion();
  const route = ROUTES[variant];
  const arches = ARCHES[variant];
  const progress = useMotionValue(still ? 1 : 0.16);
  const x = useTransform(progress, (t) => at(t, route)[0]);
  const y = useTransform(progress, (t) => at(t, route)[1]);
  const rotate = useTransform(progress, (t) => heading(t, route));
  const { scrollY } = useScroll();
  const smoothY = useSpring(scrollY, { stiffness: 120, damping: 24, restDelta: 0.001 });

  useEffect(() => {
    if (still) return;
    const run = animate(progress, 1, { duration: 2.4, ease: [0.22, 0.61, 0.36, 1] });
    return () => run.stop();
  }, [still, progress]);

  const d = `M${route[0]} Q${route[1]} ${route[2]}`;

  return (
    <div className={`scene scene-${variant}`}>
      <motion.div
        className="scene-sun"
        initial={false}
        animate={still ? undefined : { scale: [0.96, 1.02, 1] }}
        transition={{ duration: 1.4, ease: [0.22, 0.61, 0.36, 1] }}
      />
      <div className="scene-ring" aria-hidden="true" />

      {arches.map((a, i) => (
        <ArchFigure key={i} a={a} i={i} shot={shots[i]} still={!!still} scrollY={smoothY} priority={i === 1} />
      ))}

      <svg className="scene-sky" viewBox="0 0 600 560" aria-hidden="true">
        <motion.path d={d} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" style={{ pathLength: progress }} className="trail" />
        {!still && (
          <g transform="translate(0 52)">
            <motion.g initial={{ x: 150 }} animate={{ x: 680 }} transition={{ duration: 22, repeat: Infinity, ease: 'linear', repeatDelay: 3 }}>
              <g transform="rotate(90) scale(.4) translate(-50 -50)" className="ambient"><PlaneShape /></g>
            </motion.g>
          </g>
        )}
        <motion.g animate={still ? undefined : { y: [0, -7, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
          <motion.g style={{ x, y, rotate }}>
            <g transform="scale(1.45) translate(-50 -50)" className="plane"><PlaneShape /></g>
          </motion.g>
        </motion.g>
      </svg>
    </div>
  );
}

function ArchFigure({ a, i, shot, still, scrollY, priority }: { a: { x: number; w: number; h: number; b: number; depth: number }; i: number; shot?: Shot; still: boolean; scrollY: MotionValue<number>; priority: boolean }) {
  const lift = useTransform(scrollY, [0, 700], [0, -a.depth]);
  return (
    <motion.div className="arch-wrap" style={{ left: `${a.x}%`, width: `${a.w}%`, height: `${a.h}%`, bottom: `${a.b}%`, y: still ? 0 : lift }}>
      <motion.figure
        className="arch"
        initial={false}
        animate={still ? undefined : { y: [10, 0] }}
        transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 0.61, 0.36, 1] }}
      >
        {shot?.src && <img src={shot.src} srcSet={shot.srcSet} sizes="(max-width: 900px) 30vw, 200px" alt={shot.alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" />}
        <figcaption>{shot?.label}</figcaption>
      </motion.figure>
    </motion.div>
  );
}
