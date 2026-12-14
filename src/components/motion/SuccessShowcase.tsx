import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Plane } from './Plane';

type Props = {
  src: string;
  srcSet?: string;
  alt: string;
};

/** Animated showcase frame pairing a responsive visa-approval image with subtle Ken Burns motion and scroll parallax. */
export default function SuccessShowcase({ src, srcSet, alt }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  const parallaxY = useTransform(smooth, [0, 1], [16, -16]);

  return (
    <div className="success-stage" ref={ref}>
      <motion.div
        className="success-orb"
        aria-hidden="true"
        animate={still ? undefined : { scale: [1, 1.08, 1], opacity: [0.65, 0.85, 0.65] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="success-ring"
        aria-hidden="true"
        animate={still ? undefined : { rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
      />

      <motion.figure
        className="success-card"
        style={still ? undefined : { y: parallaxY }}
        initial={false}
        whileInView={still ? undefined : { scale: [0.97, 1] }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.7, ease: [0.22, 0.61, 0.36, 1] }}
      >
        <div className="success-media">
          <motion.img
            src={src}
            srcSet={srcSet}
            sizes="(max-width: 920px) 92vw, 440px"
            alt={alt}
            loading="lazy"
            decoding="async"
            animate={still ? undefined : { scale: [1, 1.07, 1], x: [0, -6, 4, 0], y: [0, -5, 2, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        <motion.figcaption
          className="success-badge"
          animate={still ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="success-dot" aria-hidden="true" />
          <span>File checked &amp; visa approved</span>
          <span className="success-plane" aria-hidden="true"><Plane size={18} /></span>
        </motion.figcaption>
      </motion.figure>
    </div>
  );
}
