import { useEffect, useMemo, useState } from 'react';
import NumberFlow from '@number-flow/react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, Home, Layers, Gem, BedDouble, Store, Info } from 'lucide-react';
import { toast } from 'sonner';
import { WhatsAppIcon } from '../WhatsAppIcon';
import { buttonVariants } from '../ui/button';
import { cn, formatGYD, waLink } from '@/lib/utils';
import type { ModelId } from '@/data/site';

const BASE_PRICE = 9_300_000;
const REBATE = 100_000;

const modelOptions: { id: ModelId; name: string; note: string; icon: any; defaultBeds: number | null }[] = [
  { id: 'three-bed', name: '3-Bedroom House', note: 'GYD $9.3M', icon: Home, defaultBeds: 3 },
  { id: 'four-bed', name: 'Spacious 4-Bed', note: 'Price on request', icon: BedDouble, defaultBeds: 4 },
  { id: 'two-storey', name: '2-Storey Unit', note: 'Price on request', icon: Layers, defaultBeds: 3 },
  { id: 'deluxe', name: 'ChefPro Deluxe', note: 'Price on request', icon: Gem, defaultBeds: 3 },
  { id: 'business', name: 'Business Unit', note: 'Price on request', icon: Store, defaultBeds: null },
];

const addOnOptions = [
  'Custom floor plan',
  'Extra AC unit',
  'Extra bathroom',
  'Deluxe finishes',
  'Veranda / porch',
  'Advice on land & foundation',
];

const businessUses = ['Barber shop', 'Beauty salon', 'Mini supermarket', 'Clothing store', 'Office', 'Chef Unit restaurant'];
const unitSizes = ['20ft', '40ft', 'Not sure yet'];

export default function Configurator() {
  const reduce = useReducedMotion();
  const [model, setModel] = useState<ModelId>('three-bed');
  const [beds, setBeds] = useState<number>(3);
  const [addOns, setAddOns] = useState<string[]>([]);
  const [rebate, setRebate] = useState(false);
  const [use, setUse] = useState(businessUses[0]);
  const [size, setSize] = useState(unitSizes[0]);

  useEffect(() => {
    const on = (e: Event) => {
      const id = (e as CustomEvent<ModelId>).detail;
      if (id) pickModel(id);
    };
    window.addEventListener('chefpro:configure', on);
    return () => window.removeEventListener('chefpro:configure', on);
  }, []);

  function pickModel(id: ModelId) {
    setModel(id);
    const d = modelOptions.find((m) => m.id === id)?.defaultBeds;
    if (d) setBeds(d);
  }

  const isBusiness = model === 'business';
  const current = modelOptions.find((m) => m.id === model)!;
  const priced = model === 'three-bed' && beds === 3;
  const price = priced ? BASE_PRICE - (rebate ? REBATE : 0) : 0;

  const message = useMemo(() => {
    const lines = ['Hi ChefPro Guyana! Here’s the build I put together on your website:', ''];
    lines.push(`• Model: ${current.name}`);
    if (isBusiness) {
      lines.push(`• Business: ${use}`);
      lines.push(`• Unit size: ${size}`);
    } else {
      lines.push(`• Bedrooms: ${beds}`);
    }
    if (addOns.length) lines.push(`• I’d like to discuss: ${addOns.join(', ')}`);
    if (rebate) lines.push('• I may qualify for the $100,000 rebate (farmer / healthcare / service professional)');
    if (priced) lines.push(`• Price shown on the site: ${formatGYD(BASE_PRICE)}${rebate ? ` (${formatGYD(BASE_PRICE - REBATE)} if the rebate applies)` : ''}`);
    else lines.push('• Please send me pricing for this build');
    lines.push('', 'What are the next steps?');
    return lines.join('\n');
  }, [current, isBusiness, use, size, beds, addOns, rebate, priced]);

  const toggleAddOn = (a: string) => setAddOns((xs) => (xs.includes(a) ? xs.filter((x) => x !== a) : [...xs, a]));

  const send = () => {
    toast.success('Opening WhatsApp', { description: 'Your build is pre-filled. Just hit send.' });
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr] lg:gap-6">
      {/* Controls */}
      <div className="space-y-8 rounded-3xl border border-ink/10 bg-white/60 p-5 backdrop-blur md:p-8">
        <Step n={1} title="Choose your model">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {modelOptions.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => pickModel(m.id)}
                aria-pressed={model === m.id}
                className={cn(
                  'relative flex flex-col items-start gap-3 rounded-2xl border p-4 text-left transition duration-300',
                  model === m.id ? 'border-forest-700 bg-forest-800 text-sand-50 shadow-lg' : 'border-ink/10 bg-sand-50 hover:border-ink/30',
                )}
              >
                <m.icon className={cn('size-5', model === m.id ? 'text-gold-300' : 'text-forest-600')} />
                <span>
                  <span className="block text-sm font-semibold leading-tight">{m.name}</span>
                  <span className={cn('mt-0.5 block text-xs', model === m.id ? 'text-sand-200/80' : 'text-muted-foreground')}>{m.note}</span>
                </span>
                {model === m.id && <Check className="absolute right-3 top-3 size-4 text-gold-300" />}
              </button>
            ))}
          </div>
        </Step>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={isBusiness ? 'biz' : 'home'}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {isBusiness ? (
              <Step n={2} title="What’s the business?">
                <Chips options={businessUses} value={[use]} onToggle={setUse} />
                <p className="mb-2 mt-5 text-sm font-medium text-muted-foreground">Unit size</p>
                <Chips options={unitSizes} value={[size]} onToggle={setSize} />
              </Step>
            ) : (
              <Step n={2} title="How many bedrooms?">
                <div className="inline-flex rounded-full border border-ink/10 bg-sand-50 p-1">
                  {[2, 3, 4, 5].map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setBeds(b)}
                      aria-pressed={beds === b}
                      className={cn('relative h-11 min-w-14 rounded-full px-4 text-sm font-semibold transition', beds === b ? 'text-sand-50' : 'text-ink/70 hover:text-ink')}
                    >
                      {beds === b && (
                        <motion.span layoutId="beds-pill" className="absolute inset-0 -z-0 rounded-full bg-forest-800" transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />
                      )}
                      <span className="relative">{b === 5 ? '5+' : b}</span>
                    </button>
                  ))}
                </div>
                {model === 'three-bed' && beds !== 3 && (
                  <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground"><Info className="mt-0.5 size-4 shrink-0" /> A custom layout. The team will quote it for you, since floor plans are customisable.</p>
                )}
              </Step>
            )}
          </motion.div>
        </AnimatePresence>

        <Step n={3} title="Anything else to discuss?">
          <Chips options={addOnOptions} value={addOns} onToggle={toggleAddOn} multi />
        </Step>

        <Step n={4} title="Rebate">
          <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-ink/10 bg-sand-50 p-4 transition hover:border-ink/25">
            <input type="checkbox" checked={rebate} onChange={(e) => setRebate(e.target.checked)} className="mt-0.5 size-5 accent-[var(--color-forest-700)]" />
            <span>
              <span className="block text-sm font-semibold">I’m a farmer, healthcare worker or service professional</span>
              <span className="mt-0.5 block text-xs text-muted-foreground">$100,000 rebate per home, announced at launch. Confirm current terms with the team.</span>
            </span>
          </label>
        </Step>
      </div>

      {/* Summary */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="grain relative overflow-hidden rounded-3xl bg-forest-900 p-6 text-sand-50 shadow-[0_40px_100px_-40px_rgb(7_20_15/.9)] md:p-8">
          <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-gold-500/20 blur-3xl" />
          <p className="eyebrow text-gold-300">Your build</p>
          <p className="mt-3 text-2xl font-semibold tracking-tight">{current.name}</p>

          <div className="mt-6 min-h-[5.5rem]">
            {priced ? (
              <>
                <p className="text-xs uppercase tracking-[0.16em] text-sand-200/70">{rebate ? 'With rebate, if eligible' : 'Price'}</p>
                <p className="mt-1 text-[clamp(2.2rem,5vw,3.2rem)] font-semibold leading-none tracking-[-0.03em] tabular-nums">
                  <span className="mr-1 align-top text-base font-semibold text-gold-300">GYD $</span>
                  <NumberFlow value={price} transformTiming={{ duration: 900, easing: 'cubic-bezier(.16,1,.3,1)' }} />
                </p>
                {addOns.length > 0 && <p className="mt-2 text-sm text-sand-200/75">+ extras quoted by the team</p>}
              </>
            ) : (
              <>
                <p className="text-xs uppercase tracking-[0.16em] text-sand-200/70">Price</p>
                <p className="mt-1 text-3xl font-semibold tracking-tight">On request</p>
                <p className="mt-2 text-sm text-sand-200/75">Send your build and the team will quote it.</p>
              </>
            )}
          </div>

          <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm">
            {isBusiness ? (
              <>
                <Line k="Business" v={use} />
                <Line k="Unit size" v={size} />
              </>
            ) : (
              <Line k="Bedrooms" v={beds === 5 ? '5+' : String(beds)} />
            )}
            <Line k="Full package" v="Included" />
            {addOns.length > 0 && <Line k="To discuss" v={`${addOns.length} item${addOns.length > 1 ? 's' : ''}`} />}
            {rebate && <Line k="Rebate" v={priced ? `− ${formatGYD(REBATE)}*` : 'Ask about it*'} />}
          </ul>

          <a href={waLink(message)} target="_blank" rel="noopener" onClick={send} className={buttonVariants({ variant: 'whatsapp', size: 'lg', class: 'mt-7 w-full' })}>
            <WhatsAppIcon /> Send this build to WhatsApp
          </a>
          <p className="mt-3 text-center text-xs text-sand-200/60">Opens WhatsApp with your build pre-filled. Nothing is booked until you confirm with the team.</p>
          {rebate && <p className="mt-2 text-center text-[0.7rem] text-sand-200/50">*Rebate announced March 2026. Confirm current terms.</p>}
        </div>
      </div>
    </div>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-3 flex items-center gap-3 font-semibold tracking-tight">
        <span className="grid size-7 place-items-center rounded-full bg-forest-800 text-xs text-sand-50">{n}</span>
        {title}
      </p>
      {children}
    </div>
  );
}

function Chips({ options, value, onToggle, multi }: { options: string[]; value: string[]; onToggle: (v: string) => void; multi?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2" role={multi ? 'group' : 'radiogroup'}>
      {options.map((o) => {
        const on = value.includes(o);
        return (
          <button
            key={o}
            type="button"
            onClick={() => onToggle(o)}
            aria-pressed={on}
            className={cn('inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition', on ? 'border-forest-700 bg-forest-800 text-sand-50' : 'border-ink/10 bg-sand-50 text-ink/75 hover:border-ink/30')}
          >
            {on && <Check className="size-3.5 text-gold-300" />}
            {o}
          </button>
        );
      })}
    </div>
  );
}

function Line({ k, v }: { k: string; v: string }) {
  return (
    <li className="flex items-center justify-between gap-4">
      <span className="text-sand-200/70">{k}</span>
      <span className="font-medium">{v}</span>
    </li>
  );
}
