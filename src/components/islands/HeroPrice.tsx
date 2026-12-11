import NumberFlow from '@number-flow/react';
import { useEffect, useState } from 'react';

export default function HeroPrice({ value }: { value: number }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setV(value); return; }
    const t = setTimeout(() => setV(value), 450);
    return () => clearTimeout(t);
  }, [value]);
  return (
    <span className="inline-flex items-baseline tabular-nums" aria-label={`GYD $${value.toLocaleString('en-US')}`}>
      <span className="mr-1 text-[0.42em] font-semibold tracking-normal text-gold-300">GYD $</span>
      <NumberFlow
        value={v}
        format={{ notation: 'compact', maximumFractionDigits: 1 }}
        transformTiming={{ duration: 1400, easing: 'cubic-bezier(.16,1,.3,1)' }}
        spinTiming={{ duration: 1400, easing: 'cubic-bezier(.16,1,.3,1)' }}
        willChange
      />
    </span>
  );
}
