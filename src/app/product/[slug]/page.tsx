import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ProductGallery } from "@/components/products/product-gallery";
import { ProductGrid } from "@/components/products/product-grid";
import { PriceTag } from "@/components/products/price-tag";
import { VersionBadge } from "@/components/products/version-badge";
import { CategoryBadge } from "@/components/products/category-badge";
import { FAQAccordion } from "@/components/shared/faq-accordion";
import { FeatureList } from "@/components/products/feature-list";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getProductBySlug, searchProducts } from "@/services/products";
import { PRODUCT_STATUS, PRODUCT_VISIBILITY, PRODUCT_LICENSE_TYPES } from "@/constants/products";
import { PRODUCT_ROUTES } from "@/constants/products";
import { Shield, FileSpreadsheet, Download } from "lucide-react";
import Link from "next/link";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: product.seoTitle || product.title,
    description: product.seoDescription || product.shortDescription || undefined,
    keywords: product.seoKeywords?.split(",").map((k) => k.trim()) || undefined,
    openGraph: {
      title: product.title,
      description: product.shortDescription || undefined,
      images: product.coverImage
        ? [product.coverImage]
        : product.thumbnail
          ? [product.thumbnail]
          : undefined,
      type: "website",
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (
    !product ||
    product.status !== PRODUCT_STATUS.PUBLISHED ||
    product.visibility !== PRODUCT_VISIBILITY.PUBLIC
  ) {
    notFound();
  }

  const relatedProducts = await searchProducts(product.title.split(" ")[0], 4);
  const filteredRelated = relatedProducts.filter((p) => p.id !== product.id).slice(0, 3);

  const defaultLicense = product.licenses.find((l) => l.isDefault) || product.licenses[0];

  return (
    <Section>
      <Container>
        <div className="mb-6">
          <nav className="text-muted-foreground flex items-center gap-2 text-sm">
            <Link href={PRODUCT_ROUTES.PRODUCTS} className="hover:text-foreground">
              Products
            </Link>
            {product.category && (
              <>
                <span>/</span>
                <Link
                  href={`${PRODUCT_ROUTES.CATEGORY}/${product.category.slug}`}
                  className="hover:text-foreground"
                >
                  {product.category.name}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="text-foreground">{product.title}</span>
          </nav>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <ProductGallery images={product.images} />
          </div>

          <div className="space-y-6">
            <div>
              <div className="mb-3 flex flex-wrap gap-2">
                {product.category && <CategoryBadge category={product.category} />}
                <VersionBadge version={product.version} />
              </div>
              <h1 className="mb-2 text-3xl font-bold tracking-tight">{product.title}</h1>
              {product.shortDescription && (
                <p className="text-muted-foreground text-lg">{product.shortDescription}</p>
              )}
            </div>

            <div className="flex items-baseline gap-4">
              <PriceTag
                price={Number(product.price)}
                comparePrice={product.comparePrice ? Number(product.comparePrice) : null}
                currency={product.currency}
              />
              {product.fileSize && (
                <span className="text-muted-foreground text-sm">{product.fileSize}</span>
              )}
            </div>

            <Separator />

            {product.longDescription && (
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <p>{product.longDescription}</p>
              </div>
            )}

            {product.licenses.length > 0 && defaultLicense && (
              <div className="space-y-3">
                <h3 className="font-semibold">License</h3>
                <div className="border-border rounded-lg border p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-medium">{defaultLicense.name}</span>
                    <Badge variant="secondary">{PRODUCT_LICENSE_TYPES[defaultLicense.type]}</Badge>
                  </div>
                  {defaultLicense.features && Array.isArray(defaultLicense.features) && (
                    <FeatureList features={defaultLicense.features as string[]} />
                  )}
                </div>
              </div>
            )}

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="lg" className="flex-1">
                <Download className="mr-2 h-4 w-4" />
                Buy Now
              </Button>
              <Button variant="outline" size="lg">
                Add to Wishlist
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="text-muted-foreground flex items-center gap-2 text-sm">
                <Shield className="h-4 w-4" />
                Secure Checkout
              </div>
              <div className="text-muted-foreground flex items-center gap-2 text-sm">
                <FileSpreadsheet className="h-4 w-4" />
                Excel Compatible
              </div>
            </div>
          </div>
        </div>

        {product.faqs.length > 0 && (
          <div className="mt-16">
            <h2 className="mb-6 text-2xl font-bold">Frequently Asked Questions</h2>
            <FAQAccordion items={product.faqs} filterActive />
          </div>
        )}

        {filteredRelated.length > 0 && (
          <div className="mt-16">
            <h2 className="mb-6 text-2xl font-bold">Related Products</h2>
            <ProductGrid products={filteredRelated} columns={3} />
          </div>
        )}
      </Container>
    </Section>
  );
}
