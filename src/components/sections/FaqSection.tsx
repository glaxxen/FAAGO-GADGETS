import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { FAQS } from '@/data/faqs';

export function FaqSection() {
  return (
    <section id="faq" className="mx-auto max-w-4xl scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-6 text-center">
        <h2 className="type-section-title text-ink font-extrabold">
          Questions? <span className="text-muted">Clear answers.</span>
        </h2>
        <p className="text-muted mt-2 text-sm">
          Everything you need to know about UK-Used grading, battery health, swaps, and WhatsApp
          orders.
        </p>
      </div>

      <div className="border-border rounded-3xl border bg-white px-5 py-2 sm:px-8">
        <Accordion type="single" collapsible defaultValue="uk-used-quality">
          {FAQS.map((faq) => (
            <AccordionItem key={faq.id} value={faq.id}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
