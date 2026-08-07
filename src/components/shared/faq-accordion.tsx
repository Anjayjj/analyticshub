"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  sortOrder?: number;
  isActive?: boolean;
}

interface FAQAccordionProps {
  items: FAQItem[];
  filterActive?: boolean;
  className?: string;
}

export function FAQAccordion({ items, filterActive = false, className }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  let displayItems = items;

  if (filterActive) {
    displayItems = items
      .filter((item) => item.isActive !== false)
      .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
  }

  if (displayItems.length === 0) {
    return null;
  }

  return (
    <div className={cn("space-y-2", className)}>
      {displayItems.map((item) => (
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
