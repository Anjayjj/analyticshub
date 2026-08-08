import { redirect, notFound } from "next/navigation";
import { requireAdmin } from "@/features/admin/utils/authorization";
import { SectionHeader } from "@/components/dashboard/section-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { prisma } from "@/config/db";
import { PRODUCT_STATUSES } from "@/features/admin/constants/admin";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const STATUS_OPTIONS = Object.entries(PRODUCT_STATUSES).map(([value, label]) => ({ value, label }));

export default async function AdminProductEditPage({ params }: { params: Promise<{ id: string }> }) {
  const result = await requireAdmin();

  if (!result.authorized) {
    redirect("/login");
  }

  const { id } = await params;

  const product = await prisma.product.findUnique({
    where: { id },
    include: { category: { select: { id: true, name: true } } },
  });

  if (!product) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/products">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <SectionHeader title="Edit Product" description={`Editing: ${product.title}`} />
      </div>

      <form action={`/api/admin/products/${id}?/update`} method="POST">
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
                <Input id="title" name="title" required defaultValue={product.title} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="slug">Slug *</Label>
                <Input id="slug" name="slug" required defaultValue={product.slug} />
                <p className="text-xs text-muted-foreground">SEO-friendly URL identifier. Changing slug of published product may affect SEO.</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="shortDescription">Short Description</Label>
                <Textarea id="shortDescription" name="shortDescription" rows={3} defaultValue={product.shortDescription || ""} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="longDescription">Long Description</Label>
                <Textarea id="longDescription" name="longDescription" rows={6} defaultValue={product.longDescription || ""} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="compatibleExcelVersion">Compatible Excel Version</Label>
                <Input id="compatibleExcelVersion" name="compatibleExcelVersion" defaultValue={product.compatibleExcelVersion || ""} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="version">Version</Label>
                <Input id="version" name="version" defaultValue={product.version} />
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="pricing">
            <Card className="p-6 space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="price">Price *</Label>
                  <Input id="price" name="price" type="number" step="0.01" required defaultValue={product.price.toString()} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="comparePrice">Compare Price</Label>
                  <Input id="comparePrice" name="comparePrice" type="number" step="0.01" defaultValue={product.comparePrice?.toString() || ""} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="currency">Currency</Label>
                <Input id="currency" name="currency" defaultValue={product.currency} />
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="media">
            <Card className="p-6 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="thumbnail">Thumbnail URL</Label>
                <Input id="thumbnail" name="thumbnail" type="url" defaultValue={product.thumbnail || ""} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="coverImage">Cover Image URL</Label>
                <Input id="coverImage" name="coverImage" type="url" defaultValue={product.coverImage || ""} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="demoUrl">Demo URL</Label>
                <Input id="demoUrl" name="demoUrl" type="url" defaultValue={product.demoUrl || ""} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="previewUrl">Preview URL</Label>
                <Input id="previewUrl" name="previewUrl" type="url" defaultValue={product.previewUrl || ""} />
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="seo">
            <Card className="p-6 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="seoTitle">SEO Title</Label>
                <Input id="seoTitle" name="seoTitle" defaultValue={product.seoTitle || ""} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="seoDescription">SEO Description</Label>
                <Textarea id="seoDescription" name="seoDescription" rows={3} defaultValue={product.seoDescription || ""} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="seoKeywords">SEO Keywords</Label>
                <Input id="seoKeywords" name="seoKeywords" defaultValue={product.seoKeywords || ""} />
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="publishing">
            <Card className="p-6 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select name="status" defaultValue={product.status}>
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
                <Select name="visibility" defaultValue={product.visibility}>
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
          <Button type="submit">Save Changes</Button>
        </div>
      </form>
    </div>
  );
}
