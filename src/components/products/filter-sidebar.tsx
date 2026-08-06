"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { CategoryWithCount, TagWithCount } from "@/types/products";
import { getCategories, getTags } from "@/services/products";
import { cn } from "@/lib/utils";
import { SORT_OPTIONS } from "@/constants/products";

interface FilterSidebarProps {
  className?: string;
}

export function FilterSidebar({ className }: FilterSidebarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [categories, setCategories] = useState<CategoryWithCount[]>([]);
  const [tags, setTags] = useState<TagWithCount[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const selectedCategory = searchParams.get("category") || "";
  const selectedTag = searchParams.get("tag") || "";
  const selectedSort = searchParams.get("sort") || "newest";

  useEffect(() => {
    async function loadFilters() {
      try {
        const [cats, tagsList] = await Promise.all([getCategories(), getTags()]);
        setCategories(cats);
        setTags(tagsList);
      } catch (error) {
        console.error("Failed to load filters:", error);
      } finally {
        setIsLoading(false);
      }
    }
    loadFilters();
  }, []);

  const updateFilter = useCallback(
    (key: string, value: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      params.set("page", "1");
      router.push(`/products?${params.toString()}`);
    },
    [router, searchParams]
  );

  const clearFilters = useCallback(() => {
    router.push("/products");
  }, [router]);

  if (isLoading) {
    return <div className="space-y-4">Loading filters...</div>;
  }

  return (
    <div className={cn("space-y-6", className)}>
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Filters</h3>
        <Button variant="ghost" size="sm" onClick={clearFilters}>
          Clear all
        </Button>
      </div>

      <div className="space-y-4">
        <h4 className="text-sm font-medium">Category</h4>
        <div className="space-y-2">
          {categories.map((category) => (
            <label key={category.id} className="flex cursor-pointer items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox
                  checked={selectedCategory === category.slug}
                  onCheckedChange={(checked) =>
                    updateFilter("category", checked ? category.slug : null)
                  }
                />
                <span className="text-sm">{category.name}</span>
              </div>
              <span className="text-muted-foreground text-xs">{category._count.products}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-sm font-medium">Tags</h4>
        <div className="space-y-2">
          {tags.slice(0, 10).map((tag) => (
            <label key={tag.id} className="flex cursor-pointer items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox
                  checked={selectedTag === tag.slug}
                  onCheckedChange={(checked) => updateFilter("tag", checked ? tag.slug : null)}
                />
                <span className="text-sm">{tag.name}</span>
              </div>
              <span className="text-muted-foreground text-xs">{tag._count.products}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-sm font-medium">Sort By</h4>
        <select
          value={selectedSort}
          onChange={(e) => updateFilter("sort", e.target.value)}
          className="border-input bg-background w-full rounded-md border px-3 py-2 text-sm"
        >
          {Object.entries(SORT_OPTIONS).map(([key, label]) => (
            <option key={key} value={key}>
              {label.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
