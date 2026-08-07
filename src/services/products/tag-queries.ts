import { prisma } from "@/config/db";
import { TagWithCount } from "@/types/products";

export async function getTags(): Promise<TagWithCount[]> {
  const tags = await prisma.tag.findMany({
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      slug: true,
      _count: {
        select: { productTags: true },
      },
    },
  });

  return tags.map((tag) => ({
    id: tag.id,
    name: tag.name,
    slug: tag.slug,
    _count: {
      products: tag._count.productTags,
    },
  }));
}
