import { Accordion as RadixAccordion } from 'radix-ui';
import { ChevronDown } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export const Accordion = RadixAccordion.Root;

export function AccordionItem({
  value,
  className,
  children,
}: {
  value: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <RadixAccordion.Item
      value={value}
      className={cn('border-border border-b last:border-b-0', className)}
    >
      {children}
    </RadixAccordion.Item>
  );
}

export function AccordionTrigger({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <RadixAccordion.Header className="flex">
      <RadixAccordion.Trigger
        className={cn(
          'group text-ink hover:text-brand-navy focus-visible:outline-brand-blue flex min-h-14 flex-1 items-center justify-between gap-4 py-4 text-left text-base font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2',
          className,
        )}
      >
        <span>{children}</span>
        <ChevronDown
          className="text-muted group-data-[state=open]:text-brand-blue h-5 w-5 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180"
          aria-hidden="true"
        />
      </RadixAccordion.Trigger>
    </RadixAccordion.Header>
  );
}

export function AccordionContent({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <RadixAccordion.Content
      className={cn(
        'text-muted overflow-hidden pb-5 text-sm leading-relaxed sm:text-[15px]',
        className,
      )}
    >
      {children}
    </RadixAccordion.Content>
  );
}
