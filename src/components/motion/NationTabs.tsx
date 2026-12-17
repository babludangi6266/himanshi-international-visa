import { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

type Country = { name: string; flag: string; href: string };

export default function NationTabs({ regions }: { regions: Record<string, Country[]> }) {
  const keys = Object.keys(regions);
  const [active, setActive] = useState(keys[0]);
  const id = useId();
  const still = useReducedMotion();

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = keys[(i + (e.key === 'ArrowRight' ? 1 : keys.length - 1)) % keys.length];
    setActive(next);
    (document.getElementById(`${id}-${next}`) as HTMLElement | null)?.focus();
  };

  return (
    <div className="nations">
      <div className="nation-tabs" role="tablist" aria-label="Regions">
        {keys.map((k, i) => (
          <button key={k} id={`${id}-${k}`} role="tab" type="button" aria-selected={active === k} aria-controls={`${id}-panel`} tabIndex={active === k ? 0 : -1} onClick={() => setActive(k)} onKeyDown={(e) => onKey(e, i)}>
            {active === k && <motion.span layoutId={`${id}-pill`} className="pill" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
            <span className="tab-text">{k}</span>
          </button>
        ))}
      </div>
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${active}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul key={active} className="nation-grid"
            initial="hide" animate="show" exit="hide"
            variants={{ hide: { opacity: 0, transition: { duration: still ? 0 : 0.12 } }, show: { opacity: 1, transition: { staggerChildren: still ? 0 : 0.035 } } }}>
            {regions[active].map((c) => (
              <motion.li key={c.name} variants={{ hide: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}>
                <a href={c.href}>
                  <img src={`/flags/${c.flag}.svg`} alt={`${c.name} flag`} width="44" height="44" loading="lazy" />
                  <span>{c.name}</span>
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}
