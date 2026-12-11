// Vanilla NumberFlow (no React) for animated prices and counters.
// Markup: <span data-flow data-value="9300000" data-format='{"notation":"compact"}' data-prefix="$" data-trigger="load|visible">fallback</span>
import 'number-flow';
import type NumberFlow from 'number-flow';

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const easing = 'cubic-bezier(.16,1,.3,1)';

function mount(host: HTMLElement) {
  const value = Number(host.dataset.value);
  const flow = document.createElement('number-flow') as NumberFlow;
  if (host.dataset.format) flow.format = JSON.parse(host.dataset.format);
  if (host.dataset.prefix) flow.numberPrefix = host.dataset.prefix;
  if (host.dataset.suffix) flow.numberSuffix = host.dataset.suffix;
  flow.transformTiming = { duration: 1400, easing };
  flow.spinTiming = { duration: 1400, easing };
  flow.update(reduce ? value : 0);
  host.replaceChildren(flow);
  return () => flow.update(value);
}

document.querySelectorAll<HTMLElement>('[data-flow]').forEach((host) => {
  const go = mount(host);
  if (reduce) return;
  if (host.dataset.trigger === 'load') {
    setTimeout(go, 400);
  } else {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { go(); io.disconnect(); } }, { threshold: 0.5 });
    io.observe(host);
  }
});
