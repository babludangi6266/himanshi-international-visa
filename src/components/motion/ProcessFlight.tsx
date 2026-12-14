import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { Plane } from './Plane';

export default function ProcessFlight({ steps }: { steps: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 78%', 'end 50%'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 });
  const left = useTransform(smooth, [0, 1], ['1%', '97%']);
  const mobileTop = useTransform(smooth, [0, 1], ['4%', '94%']);
  const mobileFill = useTransform(smooth, [0, 1], ['0%', '100%']);
  const n = steps.length;

  return (
    <div className="flow" ref={ref}>
      <div className="flow-grid" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
        <div className="flow-mobile-rail" aria-hidden="true">
          <motion.span className="flow-mobile-fill" style={{ height: still ? '100%' : mobileFill }} />
        </div>
        <motion.span className="flow-mobile-plane" aria-hidden="true" style={{ top: still ? '94%' : mobileTop }}>
          <Plane size={20} />
        </motion.span>
        {steps.map((label, i) => (
          <Step key={label} label={label} i={i} n={n} progress={smooth} still={!!still} />
        ))}
        <div className="flow-lane" style={{ gridColumn: '1 / -1', gridRow: 2 }} aria-hidden="true">
          <motion.div className="flow-plane" style={{ left: still ? '97%' : left }}>
            <Plane size={46} />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function Step({ label, i, n, progress, still }: { label: string; i: number; n: number; progress: MotionValue<number>; still: boolean }) {
  const start = i / n;
  const lit = useTransform(progress, [start - 0.04, start + 0.06], [0, 1]);
  const dim = useTransform(lit, [0, 1], [0.4, 1]);
  const fill = useTransform(lit, [0, 1], [0, 1]);
  const above = i % 2 === 0;
  return (
    <>
      <motion.div
        className={`flow-label ${above ? 'up' : 'down'}`}
        data-step={`Step 0${i + 1}`}
        style={{ gridColumn: i + 1, gridRow: above ? 1 : 3, opacity: still ? 1 : dim }}
      >
        <span className="num">{i + 1}</span>
        <span className="txt" data-step={`Step 0${i + 1}`}>{label}</span>
      </motion.div>
      <div className="flow-chev" style={{ gridColumn: i + 1, gridRow: 2 }} aria-hidden="true">
        <motion.span style={{ opacity: still ? 1 : fill }} />
      </div>
    </>
  );
}
