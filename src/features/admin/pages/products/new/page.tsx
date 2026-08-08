"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SectionHeader } from "@/components/dashboard/section-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PRODUCT_STATUSES } from "@/features/admin/constants/admin";
import { productSchema } from "@/features/admin/schemas/admin";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const STATUS_OPTIONS = Object.entries(PRODUCT_STATUSES).map(([value, label]) => ({ value, label }));

export default function AdminProductNewPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (formData: FormData) => {
    setIsSubmitting(true);
    setError(null);

    try {
      const rawData = {
        title: formData.get("title") as string,
        slug: formData.get("slug") as string,
        shortDescription: formData.get("shortDescription") as string,
        longDescription: formData.get("longDescription") as string,
        price: formData.get("price") as string,
        comparePrice: formData.get("comparePrice") as string,
        currency: formData.get("currency") as string,
        categoryId: formData.get("categoryId") as string,
        tagIds: [],
        collectionIds: [],
        status: formData.get("status") as string,
        visibility: formData.get("visibility") as string,
        seoTitle: formData.get("seoTitle") as string,
        seoDescription: formData.get("seoDescription") as string,
        seoKeywords: formData.get("seoKeywords") as string,
        compatibleExcelVersion: formData.get("compatibleExcelVersion") as string,
        version: formData.get("version") as string,
        thumbnail: formData.get("thumbnail") as string,
        coverImage: formData.get("coverImage") as string,
        demoUrl: formData.get("demoUrl") as string,
        previewUrl: formData.get("previewUrl") as string,
      };

      const validated = productSchema.parse(rawData);

      const response = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to create product");
      }

      router.push("/admin/products");
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/products">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <SectionHeader title="Create Product" description="Add a new product to the catalog." />
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600 dark:border-red-900/30 dark:bg-red-900/20 dark:text-red-400">
          {error}
        </div>
      )}

      <form action={handleSubmit}>
        <Tabs defaultValue="basic" className="space-y-6">
          <TabsList>
            <TabsTrigger value="basic">Basic Information</TabsTrigger>
            <TabsTrigger value="pricing">Pricing</TabsTrigger>
            <TabsTrigger value="media">Media</TabsTrigger>
            <TabsTrigger value="seo">SEO</TabsTrigger>
            <TabsTrigger value="publishing">Publishing</TabsTrigger>
          </TabsList>

          <TabsContent value="basic">
            <Card className="p-6 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Title *</Label>
                <Input id="title" name="title" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="slug">Slug *</Label>
                <Input id="slug" name="slug" required />
                <p className="text-xs text-muted-foreground">SEO-friendly URL identifier (e.g., finance-dashboard)</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="shortDescription">Short Description</Label>
                <Textarea id="shortDescription" name="shortDescription" rows={3} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="longDescription">Long Description</Label>
                <Textarea id="longDescription" name="longDescription" rows={6} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="compatibleExcelVersion">Compatible Excel Version</Label>
                <Input id="compatibleExcelVersion" name="compatibleExcelVersion" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="version">Version</Label>
                <Input id="version" name="version" defaultValue="1.0.0" />
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="pricing">
            <Card className="p-6 space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="price">Price *</Label>
                  <Input id="price" name="price" type="number" step="0.01" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="comparePrice">Compare Price</Label>
                  <Input id="comparePrice" name="comparePrice" type="number" step="0.01" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="currency">Currency</Label>
                <Input id="currency" name="currency" defaultValue="USD" />
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="media">
            <Card className="p-6 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="thumbnail">Thumbnail URL</Label>
                <Input id="thumbnail" name="thumbnail" type="url" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="coverImage">Cover Image URL</Label>
                <Input id="coverImage" name="coverImage" type="url" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="demoUrl">Demo URL</Label>
                <Input id="demoUrl" name="demoUrl" type="url" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="previewUrl">Preview URL</Label>
                <Input id="previewUrl" name="previewUrl" type="url" />
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="seo">
            <Card className="p-6 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="seoTitle">SEO Title</Label>
                <Input id="seoTitle" name="seoTitle" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="seoDescription">SEO Description</Label>
                <Textarea id="seoDescription" name="seoDescription" rows={3} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="seoKeywords">SEO Keywords</Label>
                <Input id="seoKeywords" name="seoKeywords" />
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="publishing">
            <Card className="p-6 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select name="status" defaultValue="DRAFT">
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUS_OPTIONS.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="visibility">Visibility</Label>
                <Select name="visibility" defaultValue="PUBLIC">
                  <SelectTrigger>
                    <SelectValue placeholder="Select visibility" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PUBLIC">Public</SelectItem>
                    <SelectItem value="PRIVATE">Private</SelectItem>
                    <SelectItem value="UNLISTED">Unlisted</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex items-center justify-end gap-3 mt-6">
          <Link href="/admin/products">
            <Button type="button" variant="outline">Cancel</Button>
          </Link>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Create Product"}
          </Button>
        </div>
      </form>
    </div>
  );
}
