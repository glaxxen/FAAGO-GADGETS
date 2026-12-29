import { Dialog as RadixDialog } from 'radix-ui';
import { X } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export const Dialog = RadixDialog.Root;
export const DialogTrigger = RadixDialog.Trigger;
export const DialogClose = RadixDialog.Close;

interface DialogContentProps {
  children: ReactNode;
  className?: string;
  title: string;
  description?: string;
  side?: 'center' | 'right';
}

export function DialogContent({
  children,
  className,
  title,
  description,
  side = 'center',
}: DialogContentProps) {
  return (
    <RadixDialog.Portal>
      <RadixDialog.Overlay className="bg-ink/45 fixed inset-0 z-50 backdrop-blur-[2px] data-[state=open]:animate-[faago-fade-up_180ms_ease-out]" />
      <RadixDialog.Content
        className={cn(
          'text-ink fixed z-50 bg-white shadow-2xl focus:outline-none',
          side === 'center' &&
            'border-border top-1/2 left-1/2 max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border',
          side === 'right' &&
            'border-border inset-y-0 right-0 flex h-full w-full max-w-md flex-col border-l',
          className,
        )}
      >
        <div className="sr-only">
          <RadixDialog.Title>{title}</RadixDialog.Title>
          {description ? <RadixDialog.Description>{description}</RadixDialog.Description> : null}
        </div>
        {children}
        <RadixDialog.Close
          aria-label="Close"
          className="border-border text-ink hover:bg-surface focus-visible:outline-brand-blue absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full border bg-white/95 transition focus-visible:outline-2"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </RadixDialog.Close>
      </RadixDialog.Content>
    </RadixDialog.Portal>
  );
}
