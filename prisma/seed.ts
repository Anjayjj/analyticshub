import { PrismaClient } from "@prisma/client";
import { hash } from "bcrypt";

const prisma = new PrismaClient();

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "AnalyticsHub2024!Secure#Admin";

async function main() {
  const permissions = await Promise.all([
    prisma.permission.upsert({
      where: { name: "user:read" },
      update: {},
      create: { name: "user:read", description: "Read user data" },
    }),
    prisma.permission.upsert({
      where: { name: "user:write" },
      update: {},
      create: { name: "user:write", description: "Write user data" },
    }),
    prisma.permission.upsert({
      where: { name: "user:delete" },
      update: {},
      create: { name: "user:delete", description: "Delete user data" },
    }),
    prisma.permission.upsert({
      where: { name: "analytics:read" },
      update: {},
      create: { name: "analytics:read", description: "Read analytics data" },
    }),
    prisma.permission.upsert({
      where: { name: "analytics:write" },
      update: {},
      create: { name: "analytics:write", description: "Write analytics data" },
    }),
    prisma.permission.upsert({
      where: { name: "admin:access" },
      update: {},
      create: { name: "admin:access", description: "Access admin panel" },
    }),
    prisma.permission.upsert({
      where: { name: "content:manage" },
      update: {},
      create: { name: "content:manage", description: "Manage content" },
    }),
    prisma.permission.upsert({
      where: { name: "billing:manage" },
      update: {},
      create: { name: "billing:manage", description: "Manage billing" },
    }),
  ]);

  const superAdminRole = await prisma.role.upsert({
    where: { name: "SUPER_ADMIN" },
    update: {},
    create: {
      name: "SUPER_ADMIN",
      description: "Super administrator with full system access",
      isSystem: true,
      permissions: { connect: permissions },
    },
  });

  await prisma.role.upsert({
    where: { name: "ADMIN" },
    update: {},
    create: {
      name: "ADMIN",
      description: "Administrator with management access",
      isSystem: true,
      permissions: {
        connect: permissions.filter((p) => p.name !== "billing:manage"),
      },
    },
  });

  await prisma.role.upsert({
    where: { name: "CREATOR" },
    update: {},
    create: {
      name: "CREATOR",
      description: "Content creator with publishing access",
      permissions: {
        connect: permissions.filter((p) =>
          ["user:read", "analytics:read", "analytics:write", "content:manage"].includes(p.name)
        ),
      },
    },
  });

  await prisma.role.upsert({
    where: { name: "PREMIUM_MEMBER" },
    update: {},
    create: {
      name: "PREMIUM_MEMBER",
      description: "Premium member with advanced features",
      permissions: {
        connect: permissions.filter((p) =>
          ["user:read", "analytics:read", "analytics:write"].includes(p.name)
        ),
      },
    },
  });

  await prisma.role.upsert({
    where: { name: "MEMBER" },
    update: {},
    create: {
      name: "MEMBER",
      description: "Standard member",
      permissions: {
        connect: permissions.filter((p) => p.name === "user:read" || p.name === "analytics:read"),
      },
    },
  });

  await prisma.role.upsert({
    where: { name: "GUEST" },
    update: {},
    create: {
      name: "GUEST",
      description: "Guest with limited access",
      permissions: { connect: [] },
    },
  });

  const hashedPassword = await hash(ADMIN_PASSWORD, 12);

  await prisma.user.upsert({
    where: { email: "admin@analyticshub.io" },
    update: {},
    create: {
      email: "admin@analyticshub.io",
      name: "Admin User",
      password: hashedPassword,
      roleId: superAdminRole.id,
      isActive: true,
    },
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
