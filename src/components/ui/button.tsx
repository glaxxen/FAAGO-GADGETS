import { cva, type VariantProps } from 'class-variance-authority';
import { type ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        navy: 'bg-navy-deep text-white hover:bg-brand-navy-hover active:scale-[0.98]',
        gold: 'bg-gold text-ink hover:bg-gold-hover active:scale-[0.98]',
        whatsapp: 'bg-whatsapp text-white hover:bg-whatsapp-hover active:scale-[0.98]',
        blue: 'bg-brand-blue text-white hover:bg-brand-blue-dark active:scale-[0.98]',
        outline:
          'border border-border-strong bg-white text-ink hover:border-brand-navy hover:text-brand-navy',
        ghost: 'bg-transparent text-ink hover:bg-surface',
        'outline-dark': 'border border-white/25 bg-white/10 text-white hover:bg-white/20',
      },
      size: {
        sm: 'min-h-10 px-4 text-sm',
        md: 'min-h-11 px-5 text-sm',
        lg: 'min-h-12 px-6 text-base',
        icon: 'h-11 w-11 rounded-full p-0',
      },
    },
    defaultVariants: {
      variant: 'navy',
      size: 'md',
    },
  },
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = 'button', ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  ),
);
Button.displayName = 'Button';
