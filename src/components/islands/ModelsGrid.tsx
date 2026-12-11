import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Check, SlidersHorizontal } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '../ui/dialog';
import { Drawer, DrawerContent, DrawerTitle, DrawerDescription } from '../ui/drawer';
import { buttonVariants } from '../ui/button';
import { WhatsAppIcon } from '../WhatsAppIcon';
import { cn, formatGYD, waLink } from '@/lib/utils';
import type { ModelInfo } from '@/data/site';
import type { ClientImage } from '@/lib/images';

export type ModelWithImages = Omit<ModelInfo, 'images'> & { images: ClientImage[] };

function useIsDesktop() {
  const [d, setD] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const on = () => setD(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return d;
}

export default function ModelsGrid({ models }: { models: ModelWithImages[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const isDesktop = useIsDesktop();
  const active = models.find((m) => m.id === openId) ?? null;

  useEffect(() => {
    const on = (e: Event) => setOpenId((e as CustomEvent<string>).detail);
    window.addEventListener('chefpro:open-model', on);
    return () => window.removeEventListener('chefpro:open-model', on);
  }, []);

  useEffect(() => {
    const lenis = (window as any).__lenis;
    if (lenis) openId ? lenis.stop() : lenis.start();
  }, [openId]);

  const onOpenChange = (o: boolean) => { if (!o) setOpenId(null); };

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {models.map((m, i) => (
          <ModelCard key={m.id} model={m} featured={i === 0} onOpen={() => setOpenId(m.id)} index={i} />
        ))}
        <a
          href="#showroom"
          className="spotlight group relative flex min-h-[15rem] flex-col justify-between overflow-hidden rounded-3xl border border-ink/10 bg-sand-100 p-6 transition hover:border-ink/25 md:p-7"
        >
          <p className="eyebrow text-forest-600">Not sure yet?</p>
          <div>
            <p className="text-balance text-2xl font-semibold leading-tight tracking-tight">See them in person at the Diamond showroom.</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700">
              Get directions <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </div>
        </a>
      </div>

      {isDesktop ? (
        <Dialog open={!!active} onOpenChange={onOpenChange}>
          <DialogContent className="max-h-[90vh] max-w-5xl overflow-y-auto">
            {active && <ModelDetail model={active} Title={DialogTitle} Description={DialogDescription} layout="wide" />}
          </DialogContent>
        </Dialog>
      ) : (
        <Drawer open={!!active} onOpenChange={onOpenChange}>
          <DrawerContent>
            <div className="overflow-y-auto overscroll-contain pb-[max(1.5rem,env(safe-area-inset-bottom))]" data-lenis-prevent>
              {active && <ModelDetail model={active} Title={DrawerTitle} Description={DrawerDescription} layout="stack" />}
            </div>
          </DrawerContent>
        </Drawer>
      )}
    </>
  );
}

function ModelCard({ model, featured, onOpen, index }: { model: ModelWithImages; featured: boolean; onOpen: () => void; index: number }) {
  const img = model.images[0];
  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn(
        'group relative isolate flex flex-col justify-end overflow-hidden rounded-3xl bg-forest-900 text-left text-sand-50 outline-offset-4',
        featured ? 'min-h-[30rem] md:col-span-2 lg:row-span-2 lg:min-h-[40rem]' : 'min-h-[22rem] lg:min-h-0',
      )}
      aria-haspopup="dialog"
      aria-label={`${model.name}: view details`}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <img
        src={img.src}
        srcSet={img.srcSet}
        sizes={featured ? '(min-width: 1024px) 66vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw'}
        alt={img.alt}
        width={img.width}
        height={img.height}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 size-full object-cover transition duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950/95 via-forest-950/35 to-transparent" />
      <div className="absolute left-5 top-5 flex items-center gap-2 md:left-6 md:top-6">
        <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-md">{model.kicker}</span>
      </div>
      <span className="absolute right-5 top-5 grid size-11 place-items-center rounded-full bg-white/15 backdrop-blur-md transition duration-500 group-hover:rotate-45 group-hover:bg-gold-400 group-hover:text-forest-950 md:right-6 md:top-6">
        <ArrowUpRight className="size-5" />
      </span>
      <div className="p-5 md:p-7">
        <h3 className={cn('font-semibold tracking-tight', featured ? 'text-3xl md:text-5xl' : 'text-2xl')}>{model.name}</h3>
        <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          {model.price ? (
            <p className={cn('font-semibold text-gold-300', featured ? 'text-2xl md:text-3xl' : 'text-lg')}>{formatGYD(model.price)}</p>
          ) : (
            <p className="text-sm font-medium text-sand-200/85">Price on request</p>
          )}
          {featured && <p className="text-sm text-sand-200/80">800 sq ft · installed in 3–4 months</p>}
        </div>
        {featured && <p className="mt-4 max-w-md text-pretty text-sand-100/80">{model.summary}</p>}
      </div>
    </button>
  );
}

function ModelDetail({
  model, Title, Description, layout,
}: { model: ModelWithImages; Title: React.ElementType; Description: React.ElementType; layout: 'wide' | 'stack' }) {
  const msg = model.price
    ? `Hi ChefPro Guyana! I'm interested in the ${model.name} (${formatGYD(model.price)}). Can you share more details?`
    : `Hi ChefPro Guyana! I'm interested in the ${model.name}. Could you send me pricing and floor plans?`;

  const configure = () => {
    window.dispatchEvent(new CustomEvent('chefpro:configure', { detail: model.id }));
    window.dispatchEvent(new CustomEvent('chefpro:open-model', { detail: null }));
    setTimeout(() => {
      const el = document.getElementById('build');
      const lenis = (window as any).__lenis;
      if (el) lenis ? lenis.scrollTo(el, { offset: -72 }) : el.scrollIntoView({ behavior: 'smooth' });
    }, 350);
  };

  return (
    <div className={cn(layout === 'wide' ? 'grid md:grid-cols-[1.15fr_1fr]' : 'flex flex-col')}>
      <Gallery images={model.images} wide={layout === 'wide'} />
      <div className="p-6 md:p-8">
        <p className="eyebrow text-forest-600">{model.kicker}</p>
        <Title className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">{model.name}</Title>
        <p className="mt-2 text-2xl font-semibold text-forest-700">{model.price ? formatGYD(model.price) : 'Price on request'}</p>
        <Description className="mt-3 text-pretty leading-relaxed text-muted-foreground">{model.summary}</Description>

        <dl className="mt-6 grid grid-cols-2 gap-2">
          {model.facts.map((f) => (
            <div key={f.label} className="rounded-2xl bg-sand-100 px-4 py-3">
              <dt className="text-xs text-muted-foreground">{f.label}</dt>
              <dd className="mt-0.5 font-semibold">{f.value}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-6 grid gap-x-4 gap-y-2 text-sm sm:grid-cols-2">
          {model.specs.map((s) => (
            <li key={s} className="flex items-start gap-2"><Check className="mt-0.5 size-4 shrink-0 text-forest-600" />{s}</li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-2.5 sm:flex-row">
          <a href={waLink(msg)} target="_blank" rel="noopener" className={buttonVariants({ variant: 'whatsapp', size: 'lg', class: 'flex-1' })}>
            <WhatsAppIcon /> Ask on WhatsApp
          </a>
          <button type="button" onClick={configure} className={buttonVariants({ variant: 'outline', size: 'lg', class: 'flex-1' })}>
            <SlidersHorizontal /> Build this
          </button>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">Photos: recent ChefPro Guyana builds and showroom units. Finishes and layouts vary by order.</p>
      </div>
    </div>
  );
}

function Gallery({ images, wide }: { images: ClientImage[]; wide: boolean }) {
  const [ref, api] = useEmblaCarousel({ loop: true });
  const [idx, setIdx] = useState(0);
  const onSelect = useCallback(() => api && setIdx(api.selectedScrollSnap()), [api]);
  useEffect(() => {
    if (!api) return;
    api.on('select', onSelect);
    return () => { api.off('select', onSelect); };
  }, [api, onSelect]);

  return (
    <div className={cn('relative bg-forest-950', wide ? 'md:min-h-[38rem]' : 'mx-3 mt-3 overflow-hidden rounded-2xl')}>
      <div className="h-full overflow-hidden" ref={ref}>
        <div className="flex h-full touch-pan-y">
          {images.map((im, i) => (
            <div key={i} className={cn('relative min-w-0 shrink-0 grow-0 basis-full', wide ? 'h-[46vh] md:h-full' : 'aspect-[4/3.6]')}>
              <img src={im.src} srcSet={im.srcSet} sizes={wide ? '(min-width: 768px) 560px, 100vw' : '100vw'} alt={im.alt} width={im.width} height={im.height} loading={i === 0 ? 'eager' : 'lazy'} className="absolute inset-0 size-full object-cover" />
            </div>
          ))}
        </div>
      </div>
      {images.length > 1 && (
        <>
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
            {images.map((_, i) => (
              <button key={i} type="button" onClick={() => api?.scrollTo(i)} aria-label={`Photo ${i + 1}`} className={cn('h-1.5 rounded-full bg-white/50 transition-all', idx === i ? 'w-6 bg-white' : 'w-1.5')} />
            ))}
          </div>
          <button type="button" onClick={() => api?.scrollPrev()} aria-label="Previous photo" className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-ink backdrop-blur transition hover:bg-white"><ChevronLeft className="size-5" /></button>
          <button type="button" onClick={() => api?.scrollNext()} aria-label="Next photo" className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-ink backdrop-blur transition hover:bg-white"><ChevronRight className="size-5" /></button>
        </>
      )}
    </div>
  );
}
