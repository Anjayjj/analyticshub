"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Command } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

interface SearchBarProps {
  placeholder?: string;
}

export function SearchBar({ placeholder = "Search templates..." }: SearchBarProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  return (
    <>
      <Button
        variant="secondary"
        className="text-muted-foreground w-full justify-start"
        onClick={() => setOpen(true)}
      >
        <Search className="mr-2 h-4 w-4" />
        <span>{placeholder}</span>
        <kbd className="border-border bg-muted ml-auto inline-flex h-5 items-center gap-1 rounded border px-1.5 font-mono text-xs font-medium opacity-60 select-none">
          <Command className="h-3 w-3" />K
        </kbd>
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Search</DialogTitle>
          </DialogHeader>
          <div className="relative">
            <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
            <Input
              placeholder="Search templates..."
              className="pl-9"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  const query = (e.target as HTMLInputElement).value;
                  if (query) {
                    router.push(`/products?search=${encodeURIComponent(query)}`);
                    setOpen(false);
                  }
                }
              }}
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
