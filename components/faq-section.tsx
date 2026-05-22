import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/data";
import { cn } from "@/lib/utils";

export function FaqSection({ className }: { className?: string }) {
  return (
    <Accordion.Root
      className={cn("divide-y divide-border rounded-lg border border-border bg-card", className)}
      collapsible
      type="single"
    >
      {faqs.map((faq, index) => (
        <Accordion.Item key={faq.question} value={`item-${index}`}>
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-primary">
              <span>{faq.question}</span>
              <ChevronDown className="size-4 shrink-0 transition-transform group-data-[state=open]:rotate-180" />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="px-5 pb-5 text-sm leading-6 text-muted-foreground">
            {faq.answer}
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
