import { Plus } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { FAQ } from "@/lib/data";

export function FAQList({ faqs }: { faqs: FAQ[] }) {
  return (
    <Accordion type="single" collapsible className="w-full">
      {faqs.map((faq) => (
        <AccordionItem key={faq.id} value={faq.id} className="border-b border-border">
          <AccordionTrigger className="group py-5 text-left text-base font-medium hover:no-underline [&>svg]:hidden">
            <span className="flex-1">{faq.question}</span>
            <span className="ml-4 grid size-8 shrink-0 place-items-center rounded-full border border-border transition-transform group-data-[state=open]:rotate-45">
              <Plus className="size-4" />
            </span>
          </AccordionTrigger>
          <AccordionContent className="pb-5 pr-12 text-sm leading-relaxed text-muted-foreground">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
