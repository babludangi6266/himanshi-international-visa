import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

type Props = {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  caption?: string;
  className?: string;
  eager?: boolean;
};

/** Real photography container with silky Framer Motion scroll-linked vertical parallax. */
export default function ParallaxMedia({ src, srcSet, sizes = '100vw', alt, caption, className = '', eager = false }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  const y = useTransform(smooth, [0, 1], ['-5%', '5%']);

  return (
    <figure className={`parallax-frame ${className}`} ref={ref}>
      <motion.img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        style={still ? undefined : { y, scale: 1.12 }}
      />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

