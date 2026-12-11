import NumberFlow, { type Format } from '@number-flow/react';
import { useEffect, useRef, useState } from 'react';

interface Props { value: number; prefix?: string; suffix?: string; format?: Format; className?: string }

/** Counts up from zero the first time it scrolls into view. */
export default function CountUp({ value, prefix, suffix, format, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(value); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(value); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return (
    <span ref={ref} className={className}>
      <NumberFlow value={v} prefix={prefix} suffix={suffix} format={format} transformTiming={{ duration: 1200, easing: 'cubic-bezier(.16,1,.3,1)' }} spinTiming={{ duration: 1200, easing: 'cubic-bezier(.16,1,.3,1)' }} />
    </span>
  );
}
