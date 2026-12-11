import { useState } from 'react';
import { toast } from 'sonner';
import { Copy } from 'lucide-react';
import { WhatsAppIcon } from '../WhatsAppIcon';
import { buttonVariants } from '../ui/button';
import { cn, waLink } from '@/lib/utils';

const interests = ['3-Bedroom House ($9.3M)', 'Spacious 4-Bedroom', '2-Storey Unit', 'ChefPro Deluxe', 'Business Unit', 'Not sure yet'];
const landOptions = ['Yes, I have land', 'Not yet', 'In progress'];

export default function EnquiryForm() {
  const [form, setForm] = useState({ name: '', phone: '', area: '', interest: interests[0], land: landOptions[0], message: '' });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });

  const compose = () => [
    'Hi ChefPro Guyana! New enquiry from your website:',
    '',
    `• Name: ${form.name.trim()}`,
    form.phone.trim() && `• Phone: ${form.phone.trim()}`,
    form.area.trim() && `• Area: ${form.area.trim()}`,
    `• Interested in: ${form.interest}`,
    `• Land: ${form.land}`,
    form.message.trim() && '', 
    form.message.trim(),
  ].filter((l) => l !== false && l !== undefined && l !== null).join('\n').replace(/\n{3,}/g, '\n\n');

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!form.name.trim()) { toast.error('Please add your name', { description: 'So the team knows who they’re chatting with.' }); return; }
    window.open(waLink(compose()), '_blank', 'noopener');
    toast.success('Opening WhatsApp', { description: 'Your enquiry is pre-filled. Just hit send.' });
  };

  const copy = async () => {
    try { await navigator.clipboard.writeText(compose()); toast.success('Enquiry copied', { description: 'Paste it anywhere you like.' }); }
    catch { toast.error('Couldn’t copy on this device'); }
  };

  const field = 'h-12 w-full rounded-xl border border-ink/12 bg-white px-4 text-[0.95rem] text-ink outline-none transition placeholder:text-ink/35 focus:border-forest-600 focus:ring-4 focus:ring-forest-600/10';

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-3xl bg-sand-50 p-5 text-ink shadow-[0_40px_100px_-40px_rgb(0_0_0/.6)] sm:grid-cols-2 md:p-8" noValidate>
      <Field label="Your name" htmlFor="f-name">
        <input id="f-name" autoComplete="name" value={form.name} onChange={set('name')} placeholder="e.g. Shaundel" className={cn(field, touched && !form.name.trim() && 'border-gy-red/60')} required />
      </Field>
      <Field label="Phone (optional)" htmlFor="f-phone">
        <input id="f-phone" type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} placeholder="+592" className={field} />
      </Field>
      <Field label="Where are you building?" htmlFor="f-area">
        <input id="f-area" value={form.area} onChange={set('area')} placeholder="e.g. Diamond, Berbice, Linden" className={field} />
      </Field>
      <Field label="Interested in" htmlFor="f-interest">
        <select id="f-interest" value={form.interest} onChange={set('interest')} className={cn(field, 'appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2716%27 height=%2716%27 fill=%27none%27 stroke=%27%230E1512%27 stroke-width=%272%27%3E%3Cpath d=%27m4 6 4 4 4-4%27/%3E%3C/svg%3E")] bg-[right_1rem_center] bg-no-repeat pr-10')}>
          {interests.map((i) => <option key={i}>{i}</option>)}
        </select>
      </Field>
      <fieldset className="sm:col-span-2">
        <legend className="mb-2 text-sm font-medium text-ink/70">Do you have land?</legend>
        <div className="flex flex-wrap gap-2">
          {landOptions.map((o) => (
            <label key={o} className={cn('inline-flex h-10 cursor-pointer items-center rounded-full border px-4 text-sm font-medium transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold-400', form.land === o ? 'border-forest-700 bg-forest-800 text-sand-50' : 'border-ink/12 bg-white hover:border-ink/30')}>
              <input type="radio" name="land" value={o} checked={form.land === o} onChange={set('land')} className="sr-only" />
              {o}
            </label>
          ))}
        </div>
      </fieldset>
      <Field label="Anything else?" htmlFor="f-msg" className="sm:col-span-2">
        <textarea id="f-msg" rows={3} value={form.message} onChange={set('message')} placeholder="Questions, timeline, budget…" className={cn(field, 'h-auto resize-none py-3')} />
      </Field>
      <div className="flex flex-col gap-2.5 sm:col-span-2 sm:flex-row">
        <button type="submit" className={buttonVariants({ variant: 'whatsapp', size: 'lg', class: 'flex-1' })}><WhatsAppIcon /> Send on WhatsApp</button>
        <button type="button" onClick={copy} className={buttonVariants({ variant: 'outline', size: 'lg' })}><Copy /> Copy</button>
      </div>
      <p className="text-xs text-ink/50 sm:col-span-2">Nothing is stored on this site. Your message opens in WhatsApp, addressed to ChefPro Guyana (741-4663), for you to send.</p>
    </form>
  );
}

function Field({ label, htmlFor, children, className }: { label: string; htmlFor: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-ink/70">{label}</label>
      {children}
    </div>
  );
}
