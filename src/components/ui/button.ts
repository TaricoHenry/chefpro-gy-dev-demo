import { cva, type VariantProps } from 'class-variance-authority';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-300 ease-out-expo disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97] [&_svg]:size-[1.1em] [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        gold: 'bg-gold-400 text-forest-950 shadow-[0_8px_30px_-8px_rgb(217_182_95/.7)] hover:bg-gold-300 hover:shadow-[0_10px_40px_-6px_rgb(217_182_95/.8)]',
        primary: 'bg-forest-800 text-sand-50 hover:bg-forest-700',
        glass: 'border border-white/20 bg-white/10 text-white backdrop-blur-md hover:bg-white/20',
        outline: 'border border-ink/15 text-ink hover:border-ink/40 hover:bg-ink/[.03]',
        ghost: 'text-ink hover:bg-ink/5',
        whatsapp: 'bg-[#25D366] text-[#05240F] hover:bg-[#3be27a] shadow-[0_8px_30px_-10px_rgb(37_211_102/.8)]',
      },
      size: {
        sm: 'h-9 px-4 text-sm',
        md: 'h-11 px-5 text-[0.95rem]',
        lg: 'h-14 px-7 text-base',
        icon: 'size-11',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

export type ButtonVariants = VariantProps<typeof buttonVariants>;
