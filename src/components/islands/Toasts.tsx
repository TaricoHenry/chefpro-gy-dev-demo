import { Toaster } from 'sonner';
export default function Toasts() {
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
