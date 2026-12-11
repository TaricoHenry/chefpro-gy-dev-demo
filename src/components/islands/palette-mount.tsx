import { createRoot } from 'react-dom/client';
import CommandPalette from './CommandPalette';
import Toasts from './Toasts';

/** Mounts the ⌘K palette on first use, so React isn't loaded up front. */
export function mountPalette() {
  const el = document.createElement('div');
  document.body.appendChild(el);
  createRoot(el).render(
    <>
      <CommandPalette initialOpen />
      <Toasts />
    </>,
  );
}
