import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "finance" },
      update: {},
      create: {
        name: "Finance",
        slug: "finance",
        description: "Financial planning and analysis templates",
        sortOrder: 1,
        isActive: true,
      },
    }),
    prisma.category.upsert({
      where: { slug: "marketing" },
      update: {},
      create: {
        name: "Marketing",
        slug: "marketing",
        description: "Marketing strategy and campaign templates",
        sortOrder: 2,
        isActive: true,
      },
    }),
    prisma.category.upsert({
      where: { slug: "sales" },
      update: {},
      create: {
        name: "Sales",
        slug: "sales",
        description: "Sales tracking and CRM templates",
        sortOrder: 3,
        isActive: true,
      },
    }),
    prisma.category.upsert({
      where: { slug: "inventory" },
      update: {},
      create: {
        name: "Inventory",
        slug: "inventory",
        description: "Inventory management templates",
        sortOrder: 4,
        isActive: true,
      },
    }),
    prisma.category.upsert({
      where: { slug: "dashboard" },
      update: {},
      create: {
        name: "Dashboard",
        slug: "dashboard",
        description: "Executive and operational dashboards",
        sortOrder: 5,
        isActive: true,
      },
    }),
    prisma.category.upsert({
      where: { slug: "automation" },
      update: {},
      create: {
        name: "Automation",
        slug: "automation",
        description: "VBA and Power Query automation tools",
        sortOrder: 6,
        isActive: true,
      },
    }),
    prisma.category.upsert({
      where: { slug: "project-management" },
      update: {},
      create: {
        name: "Project Management",
        slug: "project-management",
        description: "Project planning and tracking",
        sortOrder: 7,
        isActive: true,
      },
    }),
    prisma.category.upsert({
      where: { slug: "hr" },
      update: {},
      create: {
        name: "HR",
        slug: "hr",
        description: "Human resources and payroll templates",
        sortOrder: 8,
        isActive: true,
      },
    }),
    prisma.category.upsert({
      where: { slug: "accounting" },
      update: {},
      create: {
        name: "Accounting",
        slug: "accounting",
        description: "Bookkeeping and financial reporting",
        sortOrder: 9,
        isActive: true,
      },
    }),
    prisma.category.upsert({
      where: { slug: "analytics" },
      update: {},
      create: {
        name: "Analytics",
        slug: "analytics",
        description: "Data analysis and visualization",
        sortOrder: 10,
        isActive: true,
      },
    }),
    prisma.category.upsert({
      where: { slug: "real-estate" },
      update: {},
      create: {
        name: "Real Estate",
        slug: "real-estate",
        description: "Property and investment analysis",
        sortOrder: 11,
        isActive: true,
      },
    }),
    prisma.category.upsert({
      where: { slug: "ecommerce" },
      update: {},
      create: {
        name: "E-Commerce",
        slug: "ecommerce",
        description: "Online store and order management",
        sortOrder: 12,
        isActive: true,
      },
    }),
    prisma.category.upsert({
      where: { slug: "startup" },
      update: {},
      create: {
        name: "Startup",
        slug: "startup",
        description: "Business model and growth templates",
        sortOrder: 13,
        isActive: true,
      },
    }),
    prisma.category.upsert({
      where: { slug: "education" },
      update: {},
      create: {
        name: "Education",
        slug: "education",
        description: "Learning management and grading",
        sortOrder: 14,
        isActive: true,
      },
    }),
    prisma.category.upsert({
      where: { slug: "healthcare" },
      update: {},
      create: {
        name: "Healthcare",
        slug: "healthcare",
        description: "Medical and clinic management",
        sortOrder: 15,
        isActive: true,
      },
    }),
  ]);

  const tags = await Promise.all([
    prisma.tag.upsert({
      where: { slug: "finance" },
      update: {},
      create: { name: "Finance", slug: "finance" },
    }),
    prisma.tag.upsert({
      where: { slug: "marketing" },
      update: {},
      create: { name: "Marketing", slug: "marketing" },
    }),
    prisma.tag.upsert({
      where: { slug: "sales" },
      update: {},
      create: { name: "Sales", slug: "sales" },
    }),
    prisma.tag.upsert({
      where: { slug: "inventory" },
      update: {},
      create: { name: "Inventory", slug: "inventory" },
    }),
    prisma.tag.upsert({
      where: { slug: "dashboard" },
      update: {},
      create: { name: "Dashboard", slug: "dashboard" },
    }),
    prisma.tag.upsert({
      where: { slug: "automation" },
      update: {},
      create: { name: "Automation", slug: "automation" },
    }),
    prisma.tag.upsert({
      where: { slug: "power-query" },
      update: {},
      create: { name: "Power Query", slug: "power-query" },
    }),
    prisma.tag.upsert({ where: { slug: "vba" }, update: {}, create: { name: "VBA", slug: "vba" } }),
    prisma.tag.upsert({ where: { slug: "ai" }, update: {}, create: { name: "AI", slug: "ai" } }),
    prisma.tag.upsert({
      where: { slug: "executive" },
      update: {},
      create: { name: "Executive", slug: "executive" },
    }),
    prisma.tag.upsert({
      where: { slug: "project-management" },
      update: {},
      create: { name: "Project Management", slug: "project-management" },
    }),
    prisma.tag.upsert({ where: { slug: "hr" }, update: {}, create: { name: "HR", slug: "hr" } }),
    prisma.tag.upsert({
      where: { slug: "accounting" },
      update: {},
      create: { name: "Accounting", slug: "accounting" },
    }),
    prisma.tag.upsert({ where: { slug: "crm" }, update: {}, create: { name: "CRM", slug: "crm" } }),
    prisma.tag.upsert({ where: { slug: "kpi" }, update: {}, create: { name: "KPI", slug: "kpi" } }),
    prisma.tag.upsert({
      where: { slug: "forecasting" },
      update: {},
      create: { name: "Forecasting", slug: "forecasting" },
    }),
    prisma.tag.upsert({
      where: { slug: "budget" },
      update: {},
      create: { name: "Budget", slug: "budget" },
    }),
    prisma.tag.upsert({
      where: { slug: "reporting" },
      update: {},
      create: { name: "Reporting", slug: "reporting" },
    }),
    prisma.tag.upsert({
      where: { slug: "real-estate" },
      update: {},
      create: { name: "Real Estate", slug: "real-estate" },
    }),
    prisma.tag.upsert({
      where: { slug: "startup" },
      update: {},
      create: { name: "Startup", slug: "startup" },
    }),
  ]);

  const collections = await Promise.all([
    prisma.collection.upsert({
      where: { slug: "featured" },
      update: {},
      create: {
        name: "Featured",
        slug: "featured",
        description: "Our top picks",
        sortOrder: 1,
        isActive: true,
      },
    }),
    prisma.collection.upsert({
      where: { slug: "best-sellers" },
      update: {},
      create: {
        name: "Best Sellers",
        slug: "best-sellers",
        description: "Most popular products",
        sortOrder: 2,
        isActive: true,
      },
    }),
    prisma.collection.upsert({
      where: { slug: "new-releases" },
      update: {},
      create: {
        name: "New Releases",
        slug: "new-releases",
        description: "Latest additions",
        sortOrder: 3,
        isActive: true,
      },
    }),
    prisma.collection.upsert({
      where: { slug: "premium" },
      update: {},
      create: {
        name: "Premium",
        slug: "premium",
        description: "High-value bundles",
        sortOrder: 4,
        isActive: true,
      },
    }),
    prisma.collection.upsert({
      where: { slug: "free" },
      update: {},
      create: {
        name: "Free",
        slug: "free",
        description: "Free templates and tools",
        sortOrder: 5,
        isActive: true,
      },
    }),
  ]);

  const products = [
    {
      title: "Financial Dashboard Pro",
      slug: "financial-dashboard-pro",
      shortDescription:
        "Complete financial planning dashboard with DCF, ratios, and scenario analysis.",
      longDescription:
        "A comprehensive financial dashboard for CFOs and analysts. Includes DCF models, financial ratios, scenario analysis, and automated reporting.",
      price: 79,
      comparePrice: 129,
      currency: "USD",
      status: "PUBLISHED",
      visibility: "PUBLIC",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=630&fit=crop",
      version: "2.1.0",
      fileSize: "15 MB",
      compatibleExcelVersion: "Excel 2016+",
      category: categories[0],
      tags: [tags[0], tags[4], tags[9]],
      collections: [collections[0], collections[1]],
      seoTitle: "Financial Dashboard Pro - Complete Financial Planning Template",
      seoDescription:
        "Complete financial planning dashboard with DCF, ratios, and scenario analysis for CFOs.",
    },
    {
      title: "Marketing Campaign Tracker",
      slug: "marketing-campaign-tracker",
      shortDescription:
        "Track multi-channel marketing campaigns with ROI calculation and attribution.",
      longDescription:
        "Track your marketing campaigns across multiple channels with built-in ROI calculation, attribution modeling, and automated reporting dashboards.",
      price: 49,
      comparePrice: null,
      currency: "USD",
      status: "PUBLISHED",
      visibility: "PUBLIC",
      thumbnail:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      coverImage:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=630&fit=crop",
      version: "1.5.0",
      fileSize: "8 MB",
      compatibleExcelVersion: "Excel 2016+",
      category: categories[1],
      tags: [tags[1], tags[13], tags[17]],
      collections: [collections[1]],
      seoTitle: "Marketing Campaign Tracker - Multi-Channel ROI Template",
      seoDescription:
        "Track multi-channel marketing campaigns with ROI calculation and attribution.",
    },
    {
      title: "Sales CRM Spreadsheet",
      slug: "sales-crm-spreadsheet",
      shortDescription: "Lightweight CRM for sales teams with pipeline management and forecasting.",
      longDescription:
        "A powerful yet simple CRM solution for small to medium sales teams. Track leads, manage pipeline, and forecast revenue with automated calculations.",
      price: 39,
      comparePrice: 59,
      currency: "USD",
      status: "PUBLISHED",
      visibility: "PUBLIC",
      thumbnail: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&h=400&fit=crop",
      coverImage: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200&h=630&fit=crop",
      version: "3.0.0",
      fileSize: "12 MB",
      compatibleExcelVersion: "Excel 2016+",
      category: categories[2],
      tags: [tags[2], tags[13], tags[15]],
      collections: [collections[1], collections[3]],
      seoTitle: "Sales CRM Spreadsheet - Pipeline Management Template",
      seoDescription: "Lightweight CRM for sales teams with pipeline management and forecasting.",
    },
    {
      title: "Inventory Manager Pro",
      slug: "inventory-manager-pro",
      shortDescription: "Complete inventory management with barcode support and reorder alerts.",
      longDescription:
        "Manage your inventory efficiently with barcode scanning support, automatic reorder alerts, stock valuation, and comprehensive reporting.",
      price: 59,
      comparePrice: 89,
      currency: "USD",
      status: "PUBLISHED",
      visibility: "PUBLIC",
      thumbnail:
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop",
      coverImage:
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&h=630&fit=crop",
      version: "2.0.0",
      fileSize: "10 MB",
      compatibleExcelVersion: "Excel 2016+",
      category: categories[3],
      tags: [tags[3], tags[5]],
      collections: [collections[0]],
      seoTitle: "Inventory Manager Pro - Complete Inventory Management",
      seoDescription: "Complete inventory management with barcode support and reorder alerts.",
    },
    {
      title: "Executive Dashboard",
      slug: "executive-dashboard",
      shortDescription: "High-level executive dashboard with KPI tracking and strategic metrics.",
      longDescription:
        "A powerful executive dashboard that consolidates key performance indicators, strategic metrics, and business health indicators into one view.",
      price: 99,
      comparePrice: 149,
      currency: "USD",
      status: "PUBLISHED",
      visibility: "PUBLIC",
      thumbnail:
        "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&h=400&fit=crop",
      coverImage:
        "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1200&h=630&fit=crop",
      version: "4.0.0",
      fileSize: "20 MB",
      compatibleExcelVersion: "Excel 2019+",
      category: categories[4],
      tags: [tags[4], tags[9], tags[14]],
      collections: [collections[0], collections[3]],
      seoTitle: "Executive Dashboard - KPI Tracking and Strategic Metrics",
      seoDescription: "High-level executive dashboard with KPI tracking and strategic metrics.",
    },
    {
      title: "Power Query Automation Kit",
      slug: "power-query-automation-kit",
      shortDescription: "50+ reusable Power Query functions for ETL automation.",
      longDescription:
        "A comprehensive collection of over 50 reusable Power Query functions to automate your data extraction, transformation, and loading processes.",
      price: 69,
      comparePrice: null,
      currency: "USD",
      status: "PUBLISHED",
      visibility: "PUBLIC",
      thumbnail:
        "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=600&h=400&fit=crop",
      coverImage:
        "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=1200&h=630&fit=crop",
      version: "1.2.0",
      fileSize: "5 MB",
      compatibleExcelVersion: "Excel 2016+",
      category: categories[5],
      tags: [tags[5], tags[6], tags[7]],
      collections: [collections[2]],
      seoTitle: "Power Query Automation Kit - 50+ Reusable Functions",
      seoDescription: "50+ reusable Power Query functions for ETL automation.",
    },
    {
      title: "Startup Financial Model",
      slug: "startup-financial-model",
      shortDescription: "Investor-ready financial model for startups with 5-year projections.",
      longDescription:
        "A comprehensive financial model designed for startups seeking investment. Includes 5-year projections, cap table, and investor-ready reports.",
      price: 89,
      comparePrice: 149,
      currency: "USD",
      status: "PUBLISHED",
      visibility: "PUBLIC",
      thumbnail: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&h=400&fit=crop",
      coverImage: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&h=630&fit=crop",
      version: "1.8.0",
      fileSize: "18 MB",
      compatibleExcelVersion: "Excel 2016+",
      category: categories[12],
      tags: [tags[0], tags[15], tags[19]],
      collections: [collections[0], collections[3]],
      seoTitle: "Startup Financial Model - Investor-Ready 5-Year Projections",
      seoDescription: "Investor-ready financial model for startups with 5-year projections.",
    },
    {
      title: "Real Estate Investment Analyzer",
      slug: "real-estate-investment-analyzer",
      shortDescription: "Analyze rental properties with cash flow, cap rate, and IRR calculations.",
      longDescription:
        "A comprehensive real estate investment analysis tool with cash flow projections, cap rate calculations, IRR analysis, and portfolio tracking.",
      price: 59,
      comparePrice: null,
      currency: "USD",
      status: "PUBLISHED",
      visibility: "PUBLIC",
      thumbnail: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop",
      coverImage: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&h=630&fit=crop",
      version: "2.3.0",
      fileSize: "14 MB",
      compatibleExcelVersion: "Excel 2016+",
      category: categories[10],
      tags: [tags[0], tags[18]],
      collections: [collections[1]],
      seoTitle: "Real Estate Investment Analyzer - Cash Flow and Cap Rate",
      seoDescription: "Analyze rental properties with cash flow, cap rate, and IRR calculations.",
    },
    {
      title: "Project Management Gantt",
      slug: "project-management-gantt",
      shortDescription: "Professional Gantt chart with resource allocation and critical path.",
      longDescription:
        "A professional project management tool with interactive Gantt charts, resource allocation, critical path analysis, and milestone tracking.",
      price: 45,
      comparePrice: 69,
      currency: "USD",
      status: "PUBLISHED",
      visibility: "PUBLIC",
      thumbnail:
        "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=600&h=400&fit=crop",
      coverImage:
        "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=1200&h=630&fit=crop",
      version: "3.1.0",
      fileSize: "11 MB",
      compatibleExcelVersion: "Excel 2016+",
      category: categories[6],
      tags: [tags[10], tags[5]],
      collections: [collections[0]],
      seoTitle: "Project Management Gantt - Resource Allocation and Critical Path",
      seoDescription: "Professional Gantt chart with resource allocation and critical path.",
    },
    {
      title: "HR Payroll Dashboard",
      slug: "hr-payroll-dashboard",
      shortDescription: "Complete HR and payroll management with tax calculations.",
      longDescription:
        "A comprehensive HR and payroll management system with automated tax calculations, leave management, and employee self-service features.",
      price: 55,
      comparePrice: null,
      currency: "USD",
      status: "PUBLISHED",
      visibility: "PUBLIC",
      thumbnail:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop",
      coverImage:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=630&fit=crop",
      version: "2.0.0",
      fileSize: "13 MB",
      compatibleExcelVersion: "Excel 2016+",
      category: categories[7],
      tags: [tags[11], tags[16]],
      collections: [collections[2]],
      seoTitle: "HR Payroll Dashboard - Complete HR Management",
      seoDescription: "Complete HR and payroll management with tax calculations.",
    },
    {
      title: "Budget Planner 2026",
      slug: "budget-planner-2026",
      shortDescription: "Personal and business budget planner with expense tracking.",
      longDescription:
        "A versatile budget planner for both personal and business use. Track expenses, set savings goals, and visualize your financial health.",
      price: 0,
      comparePrice: 29,
      currency: "USD",
      status: "PUBLISHED",
      visibility: "PUBLIC",
      thumbnail:
        "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600&h=400&fit=crop",
      coverImage:
        "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=1200&h=630&fit=crop",
      version: "1.0.0",
      fileSize: "4 MB",
      compatibleExcelVersion: "Excel 2016+",
      category: categories[0],
      tags: [tags[0], tags[16], tags[17]],
      collections: [collections[4]],
      seoTitle: "Budget Planner 2026 - Free Personal and Business Budget Template",
      seoDescription: "Personal and business budget planner with expense tracking.",
    },
  ];

  const adminUser = await prisma.user.findFirst({
    where: { email: "admin@analyticshub.io" },
  });

  if (!adminUser) {
    throw new Error("Admin user not found. Please run seed.ts first.");
  }

  for (const productData of products) {
    const product = await prisma.product.create({
      data: {
        title: productData.title,
        slug: productData.slug,
        shortDescription: productData.shortDescription,
        longDescription: productData.longDescription,
        price: productData.price,
        comparePrice: productData.comparePrice,
        currency: productData.currency,
        status: productData.status as any,
        visibility: productData.visibility as any,
        thumbnail: productData.thumbnail,
        coverImage: productData.coverImage,
        version: productData.version,
        fileSize: productData.fileSize,
        compatibleExcelVersion: productData.compatibleExcelVersion,
        seoTitle: productData.seoTitle,
        seoDescription: productData.seoDescription,
        publishedAt: new Date(),
        createdById: adminUser.id,
        updatedById: adminUser.id,
        categoryId: productData.category.id,
      },
    });

    for (const tag of productData.tags) {
      await prisma.productTag.create({
        data: {
          productId: product.id,
          tagId: tag.id,
        },
      });
    }

    for (const collection of productData.collections) {
      await prisma.productCollection.create({
        data: {
          productId: product.id,
          collectionId: collection.id,
        },
      });
    }

    await prisma.productImage.create({
      data: {
        productId: product.id,
        url: productData.coverImage || productData.thumbnail,
        alt: productData.title,
        sortOrder: 0,
        isPrimary: true,
      },
    });

    await prisma.productFile.create({
      data: {
        productId: product.id,
        name: `${productData.title}.xlsx`,
        url: `/downloads/${productData.slug}.xlsx`,
        size: productData.fileSize,
        mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        fileType: "EXCEL",
        storageKey: `products/${product.id}/files/${productData.slug}.xlsx`,
        originalFileName: `${productData.title}.xlsx`,
        isPrimary: true,
      },
    });

    await prisma.productVersion.create({
      data: {
        productId: product.id,
        version: productData.version,
        changelog: "Initial release",
        fileUrl: `/downloads/${productData.slug}-v${productData.version}.xlsx`,
        fileSize: productData.fileSize,
      },
    });

    await prisma.productLicense.create({
      data: {
        productId: product.id,
        name: "Personal",
        type: "PERSONAL",
        price: productData.price,
        features: ["Single user", "Personal use only", "6 months support"],
        isDefault: true,
      },
    });

    if (productData.price > 0) {
      await prisma.productLicense.create({
        data: {
          productId: product.id,
          name: "Commercial",
          type: "COMMERCIAL",
          price: productData.price * 2,
          features: ["Up to 10 users", "Commercial use", "12 months support", "Priority updates"],
          isDefault: false,
        },
      });
    }

    await prisma.productFAQ.createMany({
      data: [
        {
          productId: product.id,
          question: "What Excel version do I need?",
          answer: `This product requires ${productData.compatibleExcelVersion} or later.`,
          sortOrder: 0,
          isActive: true,
        },
        {
          productId: product.id,
          question: "Can I use this for commercial purposes?",
          answer:
            "Yes, with a commercial license. Personal licenses are for non-commercial use only.",
          sortOrder: 1,
          isActive: true,
        },
        {
          productId: product.id,
          question: "Do you offer refunds?",
          answer:
            "We offer a 30-day money-back guarantee if you're not satisfied with the product.",
          sortOrder: 2,
          isActive: true,
        },
      ],
    });
  }

  console.log("Products seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
