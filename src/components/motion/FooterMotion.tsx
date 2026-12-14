import { motion, useReducedMotion } from 'framer-motion';

/** Subtle Framer Motion ambient light-mode tint backdrop for the compact footer (no flying plane). */
export default function FooterMotion() {
  const still = useReducedMotion();

  if (still) return null;

  return (
    <div className="footer-fx" aria-hidden="true">
      <motion.div
        className="footer-glow footer-glow-violet"
        animate={{ x: [0, 28, -14, 0], y: [0, -16, 10, 0], scale: [1, 1.08, 0.96, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="footer-glow footer-glow-gold"
        animate={{ x: [0, -24, 14, 0], y: [0, 14, -12, 0], scale: [1, 1.07, 0.95, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}
