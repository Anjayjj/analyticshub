import { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ProductGrid } from "@/components/products/product-grid";
import { SearchBar } from "@/components/products/search-bar";
import { FilterSidebar } from "@/components/products/filter-sidebar";
import { EmptyProductState } from "@/components/products/empty-product-state";
import { Pagination } from "@/components/products/pagination";
import { getProducts } from "@/services/products";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse our collection of premium Excel templates and analytics tools.",
};

interface ProductsPageProps {
  searchParams: Promise<{
    page?: string;
    category?: string;
    tag?: string;
    search?: string;
    sort?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const page = parseInt(params.page || "1", 10);
  const limit = 12;

  const { products, pagination } = await getProducts({
    page,
    limit,
    category: params.category,
    tag: params.tag,
    search: params.search,
    sort: params.sort,
  });

  return (
    <Section>
      <Container>
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold tracking-tight">Products</h1>
          <p className="text-muted-foreground">
            Browse our collection of premium Excel templates and analytics tools.
          </p>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          <aside className="hidden w-64 flex-shrink-0 lg:block">
            <div className="sticky top-24">
              <FilterSidebar />
            </div>
          </aside>

          <div className="flex-1 space-y-6">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <SearchBar className="w-full sm:w-96" />
              <div className="text-muted-foreground text-sm">
                {pagination.total} product{pagination.total !== 1 ? "s" : ""} found
              </div>
            </div>

            {products.length > 0 ? (
              <>
                <ProductGrid products={products} columns={3} />
                <Pagination currentPage={pagination.page} totalPages={pagination.totalPages} />
              </>
            ) : (
              <EmptyProductState />
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
