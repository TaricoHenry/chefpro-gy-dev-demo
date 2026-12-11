import { Toaster } from 'sonner';
import { useState } from 'react';

export default function Toasts() {
  // Only one Toaster on the page (the ⌘K palette may have mounted one already).
  const [owner] = useState(() => {
    if (typeof window === 'undefined') return true;
    if ((window as any).__toastsOwner) return false;
    (window as any).__toastsOwner = true;
    return true;
  });
  if (!owner) return null;
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        classNames: {
          toast: '!rounded-2xl !border-ink/10 !bg-forest-900 !text-sand-50 !shadow-2xl !font-sans',
          description: '!text-sand-200/80',
        },
      }}
    />
  );
}
