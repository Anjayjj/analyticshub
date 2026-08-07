import { prisma } from "@/config/db";
import { CollectionWithCount } from "@/types/products";

export async function getCollections(): Promise<CollectionWithCount[]> {
  const collections = await prisma.collection.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
    select: {
      id: true,
      name: true,
      slug: true,
      description: true,
      sortOrder: true,
      isActive: true,
      _count: {
        select: { productCollections: true },
      },
    },
  });

  return collections.map((collection) => ({
    id: collection.id,
    name: collection.name,
    slug: collection.slug,
    description: collection.description,
    sortOrder: collection.sortOrder,
    isActive: collection.isActive,
    _count: {
      products: collection._count.productCollections,
    },
  }));
}
