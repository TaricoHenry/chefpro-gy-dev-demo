import { Command } from 'cmdk';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import {
  ArrowRight, Building2, Copy, Home, LayoutGrid, MapPin, Navigation, Phone, Search, SlidersHorizontal,
  Sparkles, Store, HelpCircle, BadgePercent, Send,
} from 'lucide-react';
import { WhatsAppIcon } from '../WhatsAppIcon';
import { waLink } from '@/lib/utils';

const sections = [
  { id: 'models', label: 'Models', icon: Home },
  { id: 'package', label: 'The full package', icon: LayoutGrid },
  { id: 'build', label: 'Build yours', icon: SlidersHorizontal },
  { id: 'business', label: 'Business units', icon: Store },
  { id: 'rebate', label: 'Rebate', icon: BadgePercent },
  { id: 'process', label: 'How it works', icon: Sparkles },
  { id: 'showroom', label: 'Showroom', icon: MapPin },
  { id: 'faq', label: 'FAQ', icon: HelpCircle },
  { id: 'enquire', label: 'Enquire', icon: Send },
];

const modelItems = [
  { id: 'three-bed', label: '3-Bedroom House · GYD $9.3M' },
  { id: 'four-bed', label: 'Spacious 4-Bedroom' },
  { id: 'two-storey', label: '2-Storey Units' },
  { id: 'deluxe', label: 'ChefPro Deluxe' },
  { id: 'business', label: 'Business Units' },
];

const DIRECTIONS = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent('3rd Avenue, Diamond, East Bank Demerara, Guyana');

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = (window as any).__lenis;
  if (lenis) lenis.scrollTo(el, { offset: -72 });
  else el.scrollIntoView({ behavior: 'smooth' });
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [isMac, setIsMac] = useState(true);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform));
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); setOpen((o) => !o); }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('chefpro:palette', onOpen);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('chefpro:palette', onOpen); };
  }, []);

  useEffect(() => {
    const lenis = (window as any).__lenis;
    if (!lenis) return;
    open ? lenis.stop() : lenis.start();
  }, [open]);

  const run = (fn: () => void) => { setOpen(false); setTimeout(fn, 60); };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-10 items-center gap-2 rounded-full border border-current/15 px-3 text-sm font-medium opacity-90 transition hover:opacity-100 hover:border-current/40"
        aria-label="Search the site"
      >
        <Search className="size-4" />
        <span className="hidden xl:inline">Search</span>
        <kbd className="hidden rounded-md border border-current/20 px-1.5 py-0.5 font-sans text-[0.7rem] leading-none sm:inline">{isMac ? '⌘' : 'Ctrl'} K</kbd>
      </button>

      <Command.Dialog
        open={open}
        onOpenChange={setOpen}
        label="Jump to"
        overlayClassName="fixed inset-0 z-[60] bg-forest-950/55 backdrop-blur-sm"
        contentClassName="fixed left-1/2 top-[12vh] z-[61] w-[calc(100%-1.5rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-2xl border border-ink/10 bg-sand-50 text-ink shadow-[0_30px_80px_-20px_rgb(7_20_15/.6)]"
      >
        <div className="flex items-center gap-3 border-b border-ink/10 px-4">
          <Search className="size-4 text-ink/50" />
          <Command.Input autoFocus placeholder="Jump to a model, section, WhatsApp…" className="h-14 w-full bg-transparent text-base outline-none placeholder:text-ink/40" />
          <kbd className="rounded-md border border-ink/15 px-1.5 py-0.5 text-[0.7rem] text-ink/50">esc</kbd>
        </div>
        <Command.List className="max-h-[60vh] overflow-y-auto overscroll-contain p-2 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:text-[0.7rem] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.16em] [&_[cmdk-group-heading]]:text-ink/45">
          <Command.Empty className="px-3 py-8 text-center text-sm text-ink/55">Nothing found. Try “3-bed” or “WhatsApp”.</Command.Empty>

          <Command.Group heading="Talk to us">
            <Item icon={<WhatsAppIcon className="size-4 text-[#1ea952]" />} onSelect={() => run(() => window.open(waLink('Hi ChefPro Guyana! I’d like to know more about your homes.'), '_blank'))} keywords={['chat', 'message', 'contact']}>
              Chat on WhatsApp
            </Item>
            <Item icon={<Phone className="size-4" />} onSelect={() => run(() => (window.location.href = 'tel:+5927414663'))} keywords={['phone', 'call', '741']}>
              Call 741-HOME (741-4663)
            </Item>
            <Item icon={<Navigation className="size-4" />} onSelect={() => run(() => window.open(DIRECTIONS, '_blank'))} keywords={['map', 'diamond', 'showroom', 'location']}>
              Directions to the Diamond showroom
            </Item>
            <Item icon={<Copy className="size-4" />} onSelect={() => run(() => { navigator.clipboard?.writeText('+592 741-4663'); toast.success('Number copied', { description: '+592 741-4663' }); })} keywords={['copy', 'number']}>
              Copy phone number
            </Item>
          </Command.Group>

          <Command.Group heading="Models">
            {modelItems.map((m) => (
              <Item key={m.id} icon={m.id === 'business' ? <Building2 className="size-4" /> : <Home className="size-4" />} onSelect={() => run(() => { scrollToId('models'); setTimeout(() => window.dispatchEvent(new CustomEvent('chefpro:open-model', { detail: m.id })), 500); })}>
                {m.label}
              </Item>
            ))}
          </Command.Group>

          <Command.Group heading="Sections">
            {sections.map((s) => (
              <Item key={s.id} icon={<s.icon className="size-4" />} onSelect={() => run(() => scrollToId(s.id))}>
                {s.label}
              </Item>
            ))}
          </Command.Group>
        </Command.List>
      </Command.Dialog>
    </>
  );
}

function Item({ children, icon, onSelect, keywords }: { children: React.ReactNode; icon: React.ReactNode; onSelect: () => void; keywords?: string[] }) {
  return (
    <Command.Item
      onSelect={onSelect}
      keywords={keywords}
      className="group flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-[0.95rem] text-ink/80 data-[selected=true]:bg-forest-800 data-[selected=true]:text-sand-50"
    >
      <span className="grid size-8 place-items-center rounded-lg bg-ink/5 group-data-[selected=true]:bg-white/10">{icon}</span>
      <span className="flex-1">{children}</span>
      <ArrowRight className="size-4 opacity-0 transition group-data-[selected=true]:opacity-60" />
    </Command.Item>
  );
}
