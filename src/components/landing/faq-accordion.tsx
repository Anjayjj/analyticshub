"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
  className?: string;
}

export function FAQAccordion({ items, className }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className={cn("space-y-3", className)}>
      {items.map((item) => (
        <div
          key={item.id}
          className="border-border bg-card overflow-hidden rounded-2xl border transition-colors"
        >
          <Button
            variant="ghost"
            className="hover:bg-muted/50 flex w-full items-center justify-between rounded-none p-5 text-left font-medium"
            onClick={() => setOpenId(openId === item.id ? null : item.id)}
          >
            <span className="pr-4">{item.question}</span>
            <ChevronDown
              className={cn(
                "h-5 w-5 shrink-0 transition-transform duration-200",
                openId === item.id && "rotate-180"
              )}
            />
          </Button>
          <div
            className={cn(
              "overflow-hidden transition-all duration-200",
              openId === item.id ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
            )}
          >
            <div className="text-muted-foreground px-5 pb-5 text-sm leading-relaxed">
              {item.answer}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
