import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Plane } from './Plane';

// A plane that crosses its section as the visitor scrolls past, leaving a thin trail.
export default function FlyBy() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 24, restDelta: 0.001 });
  const at = useTransform(smooth, [0, 1], [-8, 104]);
  const left = useTransform(at, (v) => `${v}%`);
  const top = useTransform(smooth, [0, 0.5, 1], ['84%', '62%', '76%']);
  const tilt = useTransform(smooth, [0, 0.5, 1], [60, 90, 112]);
  const trail = useTransform(at, (v) => `${Math.max(0, v)}%`);
  if (still) return null;
  return (
    <div className="flyby" ref={ref} aria-hidden="true">
      <motion.span className="flyby-trail" style={{ width: trail, top }} />
      <motion.div className="flyby-plane" style={{ left, top, rotate: tilt }}>
        <Plane size={70} />
      </motion.div>
    </div>
  );
}
