"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  sortOrder: number;
  isActive: boolean;
}

interface FAQAccordionProps {
  items: FAQItem[];
  className?: string;
}

export function FAQAccordion({ items, className }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const activeItems = items
    .filter((item) => item.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  if (activeItems.length === 0) {
    return null;
  }

  return (
    <div className={cn("space-y-2", className)}>
      {activeItems.map((item) => (
        <div key={item.id} className="border-border bg-card overflow-hidden rounded-lg border">
          <Button
            variant="ghost"
            className="hover:bg-muted/50 flex w-full items-center justify-between p-4 text-left font-medium"
            onClick={() => setOpenId(openId === item.id ? null : item.id)}
          >
            <span>{item.question}</span>
            <ChevronDown
              className={cn("h-4 w-4 transition-transform", openId === item.id && "rotate-180")}
            />
          </Button>
          {openId === item.id && (
            <div className="text-muted-foreground px-4 pb-4 text-sm">{item.answer}</div>
          )}
        </div>
      ))}
    </div>
  );
}
