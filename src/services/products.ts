import { prisma } from "@/config/db";
import {
  ProductListParams,
  ProductListResponse,
  ProductWithRelations,
  ProductCardData,
  CategoryWithCount,
  TagWithCount,
  CollectionWithCount,
} from "@/types/products";
import { PRODUCT_STATUS, PRODUCT_VISIBILITY } from "@/constants/products";

export async function getProducts(params: ProductListParams): Promise<ProductListResponse> {
  const {
    page = 1,
    limit = 12,
    category,
    tag,
    collection,
    search,
    sort = "newest",
    minPrice,
    maxPrice,
    status = PRODUCT_STATUS.PUBLISHED,
    visibility = PRODUCT_VISIBILITY.PUBLIC,
  } = params;

  const skip = (page - 1) * limit;

  const where: Record<string, unknown> = {
    status,
    visibility,
    deletedAt: null,
  };

  if (category) {
    where.category = { slug: category };
  }

  if (tag) {
    where.tags = { some: { tag: { slug: tag } } };
  }

  if (collection) {
    where.collections = { some: { collection: { slug: collection } } };
  }

  if (search) {
    where.OR = [
      { title: { contains: search, mode: "insensitive" } },
      { shortDescription: { contains: search, mode: "insensitive" } },
      { longDescription: { contains: search, mode: "insensitive" } },
    ];
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    where.price = {};
    if (minPrice !== undefined) {
      (where.price as Record<string, unknown>).gte = minPrice;
    }
    if (maxPrice !== undefined) {
      (where.price as Record<string, unknown>).lte = maxPrice;
    }
  }

  let orderBy: Record<string, unknown> = { createdAt: "desc" };

  switch (sort) {
    case "popular":
      orderBy = { createdAt: "desc" };
      break;
    case "price_asc":
      orderBy = { price: "asc" };
      break;
    case "price_desc":
      orderBy = { price: "desc" };
      break;
    case "rating":
      orderBy = { createdAt: "desc" };
      break;
    case "name_asc":
      orderBy = { title: "asc" };
      break;
    case "name_desc":
      orderBy = { title: "desc" };
      break;
    default:
      orderBy = { createdAt: "desc" };
  }

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      skip,
      take: limit,
      orderBy,
      select: {
        id: true,
        title: true,
        slug: true,
        shortDescription: true,
        price: true,
        comparePrice: true,
        currency: true,
        thumbnail: true,
        version: true,
        status: true,
        publishedAt: true,
        createdAt: true,
        category: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
        productTags: {
          select: {
            tag: {
              select: {
                id: true,
                name: true,
                slug: true,
              },
            },
          },
        },
      },
    }),
    prisma.product.count({ where }),
  ]);

  return {
    products: products.map((product) => ({
      ...product,
      price: Number(product.price),
      comparePrice: product.comparePrice ? Number(product.comparePrice) : null,
      tags: product.productTags.map((pt) => pt.tag),
    })) as ProductCardData[],
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function getProductBySlug(slug: string): Promise<ProductWithRelations | null> {
  const product = await prisma.product.findFirst({
    where: {
      slug,
      status: PRODUCT_STATUS.PUBLISHED,
      visibility: PRODUCT_VISIBILITY.PUBLIC,
      deletedAt: null,
    },
    include: {
      category: {
        select: {
          id: true,
          name: true,
          slug: true,
        },
      },
      productTags: {
        include: {
          tag: {
            select: {
              id: true,
              name: true,
              slug: true,
            },
          },
        },
      },
      images: {
        orderBy: { sortOrder: "asc" },
      },
      files: {
        orderBy: { createdAt: "asc" },
      },
      versions: {
        orderBy: { releasedAt: "desc" },
      },
      licenses: {
        orderBy: { sortOrder: "asc" },
      },
      faqs: {
        where: { isActive: true },
        orderBy: { sortOrder: "asc" },
      },
      reviews: {
        where: { isApproved: true },
        include: {
          user: {
            select: {
              name: true,
              image: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
        take: 10,
      },
      createdBy: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      updatedBy: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });

  if (!product) return null;

  const { productTags, ...rest } = product;

  return {
    ...rest,
    price: Number(rest.price),
    comparePrice: rest.comparePrice ? Number(rest.comparePrice) : null,
    tags: productTags.map((pt) => pt.tag),
    licenses: rest.licenses.map((license) => ({
      ...license,
      price: Number(license.price),
    })),
  } as ProductWithRelations;
}

export async function getCategories(): Promise<CategoryWithCount[]> {
  const categories = await prisma.category.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
    include: {
      _count: {
        select: { products: true },
      },
      children: {
        where: { isActive: true },
        orderBy: { sortOrder: "asc" },
        include: {
          _count: {
            select: { products: true },
          },
        },
      },
    },
  });

  return categories;
}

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

export async function searchProducts(query: string, limit = 10): Promise<ProductCardData[]> {
  const products = await prisma.product.findMany({
    where: {
      status: PRODUCT_STATUS.PUBLISHED,
      visibility: PRODUCT_VISIBILITY.PUBLIC,
      deletedAt: null,
      OR: [
        { title: { contains: query, mode: "insensitive" } },
        { shortDescription: { contains: query, mode: "insensitive" } },
      ],
    },
    take: limit,
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      title: true,
      slug: true,
      shortDescription: true,
      price: true,
      comparePrice: true,
      currency: true,
      thumbnail: true,
      version: true,
      status: true,
      publishedAt: true,
      createdAt: true,
      category: {
        select: {
          id: true,
          name: true,
          slug: true,
        },
      },
      productTags: {
        select: {
          tag: {
            select: {
              id: true,
              name: true,
              slug: true,
            },
          },
        },
      },
    },
  });

  return products.map((product) => ({
    ...product,
    price: Number(product.price),
    comparePrice: product.comparePrice ? Number(product.comparePrice) : null,
    tags: product.productTags.map((pt) => pt.tag),
  })) as ProductCardData[];
}
