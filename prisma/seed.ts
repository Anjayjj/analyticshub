import { PrismaClient } from "@prisma/client";
import { hash } from "bcrypt";

const prisma = new PrismaClient();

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
      where: { name: "admin:access" },
      update: {},
      create: { name: "admin:access", description: "Access admin panel" },
    }),
  ]);

  await prisma.role.upsert({
    where: { name: "USER" },
    update: {},
    create: {
      name: "USER",
      description: "Standard user role",
      permissions: {
        connect: permissions.filter((p) => p.name === "user:read" || p.name === "analytics:read"),
      },
    },
  });

  await prisma.role.upsert({
    where: { name: "ADMIN" },
    update: {},
    create: {
      name: "ADMIN",
      description: "Administrator role",
      permissions: {
        connect: permissions,
      },
    },
  });

  await prisma.role.upsert({
    where: { name: "SUPER_ADMIN" },
    update: {},
    create: {
      name: "SUPER_ADMIN",
      description: "Super administrator role",
      isSystem: true,
      permissions: {
        connect: permissions,
      },
    },
  });

  const hashedPassword = await hash("admin123456", 12);

  await prisma.user.upsert({
    where: { email: "admin@analyticshub.io" },
    update: {},
    create: {
      email: "admin@analyticshub.io",
      name: "Admin User",
      password: hashedPassword,
      roleId: (await prisma.role.findUnique({ where: { name: "SUPER_ADMIN" } }))!.id,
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
