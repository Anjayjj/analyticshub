-- Create enums
CREATE TYPE "EntitlementStatus" AS ENUM ('ACTIVE', 'EXPIRED', 'REVOKED', 'SUSPENDED');
CREATE TYPE "LicenseStatus" AS ENUM ('ACTIVE', 'EXPIRED', 'REVOKED', 'SUSPENDED');
CREATE TYPE "DownloadStatus" AS ENUM ('AUTHORIZED', 'STARTED', 'COMPLETED', 'FAILED', 'DENIED');

-- Alter product_files table
ALTER TABLE "product_files" ADD COLUMN IF NOT EXISTS "versionId" TEXT;
ALTER TABLE "product_files" ADD COLUMN IF NOT EXISTS "originalFileName" TEXT;
ALTER TABLE "product_files" ADD COLUMN IF NOT EXISTS "checksum" TEXT;
ALTER TABLE "product_files" ADD COLUMN IF NOT EXISTS "storageProvider" TEXT NOT NULL DEFAULT 'local';
ALTER TABLE "product_files" ADD COLUMN IF NOT EXISTS "storageKey" TEXT;
ALTER TABLE "product_files" ADD COLUMN IF NOT EXISTS "isActive" BOOLEAN NOT NULL DEFAULT true;

-- Alter product_versions table
ALTER TABLE "product_versions" ADD COLUMN IF NOT EXISTS "storageProvider" TEXT NOT NULL DEFAULT 'local';
ALTER TABLE "product_versions" ADD COLUMN IF NOT EXISTS "storageKey" TEXT;
ALTER TABLE "product_versions" ADD COLUMN IF NOT EXISTS "checksum" TEXT;
ALTER TABLE "product_versions" ADD COLUMN IF NOT EXISTS "isActive" BOOLEAN NOT NULL DEFAULT true;

-- Alter product_licenses table
ALTER TABLE "product_licenses" ADD COLUMN IF NOT EXISTS "licenseKey" TEXT;
ALTER TABLE "product_licenses" ADD COLUMN IF NOT EXISTS "status" "LicenseStatus" NOT NULL DEFAULT 'ACTIVE';
ALTER TABLE "product_licenses" ADD COLUMN IF NOT EXISTS "issuedAt" TIMESTAMP;
ALTER TABLE "product_licenses" ADD COLUMN IF NOT EXISTS "expiresAt" TIMESTAMP;
ALTER TABLE "product_licenses" ADD COLUMN IF NOT EXISTS "maxDownloads" INTEGER;
ALTER TABLE "product_licenses" ADD COLUMN IF NOT EXISTS "downloadCount" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "product_licenses" ADD COLUMN IF NOT EXISTS "userId" TEXT;
ALTER TABLE "product_licenses" ADD COLUMN IF NOT EXISTS "orderId" TEXT;
ALTER TABLE "product_licenses" ADD COLUMN IF NOT EXISTS "revokedAt" TIMESTAMP;
ALTER TABLE "product_licenses" ADD COLUMN IF NOT EXISTS "suspendedAt" TIMESTAMP;

-- Create entitlements table
CREATE TABLE "entitlements" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "orderId" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "licenseId" TEXT,
    "versionId" TEXT,
    "status" "EntitlementStatus" NOT NULL DEFAULT 'ACTIVE',
    "expiresAt" TIMESTAMP,
    "revokedAt" TIMESTAMP,
    "suspendedAt" TIMESTAMP,
    "notes" TEXT,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "entitlements_pkey" PRIMARY KEY ("id")
);

-- Create entitlement_items table
CREATE TABLE "entitlement_items" (
    "id" TEXT NOT NULL,
    "entitlementId" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "versionId" TEXT,
    "licenseId" TEXT,
    "orderId" TEXT,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "entitlement_items_pkey" PRIMARY KEY ("id")
);

-- Create downloads table
CREATE TABLE "downloads" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "productFileId" TEXT NOT NULL,
    "versionId" TEXT,
    "orderId" TEXT,
    "licenseId" TEXT,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "status" "DownloadStatus" NOT NULL DEFAULT 'AUTHORIZED',
    "downloadedAt" TIMESTAMP,
    "expiresAt" TIMESTAMP,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "downloads_pkey" PRIMARY KEY ("id")
);

-- Add unique constraints
CREATE UNIQUE INDEX IF NOT EXISTS "product_files_storageKey_key" ON "product_files"("storageKey");
CREATE UNIQUE INDEX IF NOT EXISTS "product_licenses_licenseKey_key" ON "product_licenses"("licenseKey");
CREATE UNIQUE INDEX IF NOT EXISTS "entitlements_orderId_productId_userId_key" ON "entitlements"("orderId", "productId", "userId");

-- Add indexes
CREATE INDEX IF NOT EXISTS "product_files_productId_idx" ON "product_files"("productId");
CREATE INDEX IF NOT EXISTS "product_files_versionId_idx" ON "product_files"("versionId");
CREATE INDEX IF NOT EXISTS "product_files_storageKey_idx" ON "product_files"("storageKey");
CREATE INDEX IF NOT EXISTS "product_versions_productId_idx" ON "product_versions"("productId");
CREATE INDEX IF NOT EXISTS "product_versions_storageKey_idx" ON "product_versions"("storageKey");
CREATE INDEX IF NOT EXISTS "product_licenses_productId_idx" ON "product_licenses"("productId");
CREATE INDEX IF NOT EXISTS "product_licenses_licenseKey_idx" ON "product_licenses"("licenseKey");
CREATE INDEX IF NOT EXISTS "product_licenses_userId_idx" ON "product_licenses"("userId");
CREATE INDEX IF NOT EXISTS "product_licenses_orderId_idx" ON "product_licenses"("orderId");
CREATE INDEX IF NOT EXISTS "product_licenses_status_idx" ON "product_licenses"("status");
CREATE INDEX IF NOT EXISTS "entitlements_userId_idx" ON "entitlements"("userId");
CREATE INDEX IF NOT EXISTS "entitlements_orderId_idx" ON "entitlements"("orderId");
CREATE INDEX IF NOT EXISTS "entitlements_productId_idx" ON "entitlements"("productId");
CREATE INDEX IF NOT EXISTS "entitlements_licenseId_idx" ON "entitlements"("licenseId");
CREATE INDEX IF NOT EXISTS "entitlements_status_idx" ON "entitlements"("status");
CREATE INDEX IF NOT EXISTS "entitlements_createdAt_idx" ON "entitlements"("createdAt");
CREATE INDEX IF NOT EXISTS "entitlement_items_entitlementId_idx" ON "entitlement_items"("entitlementId");
CREATE INDEX IF NOT EXISTS "entitlement_items_productId_idx" ON "entitlement_items"("productId");
CREATE INDEX IF NOT EXISTS "entitlement_items_versionId_idx" ON "entitlement_items"("versionId");
CREATE INDEX IF NOT EXISTS "entitlement_items_licenseId_idx" ON "entitlement_items"("licenseId");
CREATE INDEX IF NOT EXISTS "downloads_userId_idx" ON "downloads"("userId");
CREATE INDEX IF NOT EXISTS "downloads_productId_idx" ON "downloads"("productId");
CREATE INDEX IF NOT EXISTS "downloads_productFileId_idx" ON "downloads"("productFileId");
CREATE INDEX IF NOT EXISTS "downloads_versionId_idx" ON "downloads"("versionId");
CREATE INDEX IF NOT EXISTS "downloads_orderId_idx" ON "downloads"("orderId");
CREATE INDEX IF NOT EXISTS "downloads_licenseId_idx" ON "downloads"("licenseId");
CREATE INDEX IF NOT EXISTS "downloads_status_idx" ON "downloads"("status");
CREATE INDEX IF NOT EXISTS "downloads_createdAt_idx" ON "downloads"("createdAt");

-- Add foreign keys
ALTER TABLE "product_files" ADD CONSTRAINT "product_files_versionId_fkey" FOREIGN KEY ("versionId") REFERENCES "product_versions"("id") ON DELETE SET NULL;
ALTER TABLE "product_licenses" ADD CONSTRAINT "product_licenses_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE SET NULL;
ALTER TABLE "product_licenses" ADD CONSTRAINT "product_licenses_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "orders"("id") ON DELETE SET NULL;
ALTER TABLE "entitlements" ADD CONSTRAINT "entitlements_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE;
ALTER TABLE "entitlements" ADD CONSTRAINT "entitlements_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "orders"("id") ON DELETE CASCADE;
ALTER TABLE "entitlements" ADD CONSTRAINT "entitlements_productId_fkey" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE CASCADE;
ALTER TABLE "entitlements" ADD CONSTRAINT "entitlements_licenseId_fkey" FOREIGN KEY ("licenseId") REFERENCES "product_licenses"("id") ON DELETE SET NULL;
ALTER TABLE "entitlements" ADD CONSTRAINT "entitlements_versionId_fkey" FOREIGN KEY ("versionId") REFERENCES "product_versions"("id") ON DELETE SET NULL;
ALTER TABLE "entitlement_items" ADD CONSTRAINT "entitlement_items_entitlementId_fkey" FOREIGN KEY ("entitlementId") REFERENCES "entitlements"("id") ON DELETE CASCADE;
ALTER TABLE "entitlement_items" ADD CONSTRAINT "entitlement_items_productId_fkey" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE CASCADE;
ALTER TABLE "entitlement_items" ADD CONSTRAINT "entitlement_items_versionId_fkey" FOREIGN KEY ("versionId") REFERENCES "product_versions"("id") ON DELETE SET NULL;
ALTER TABLE "entitlement_items" ADD CONSTRAINT "entitlement_items_licenseId_fkey" FOREIGN KEY ("licenseId") REFERENCES "product_licenses"("id") ON DELETE SET NULL;
ALTER TABLE "entitlement_items" ADD CONSTRAINT "entitlement_items_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "orders"("id") ON DELETE SET NULL;
ALTER TABLE "downloads" ADD CONSTRAINT "downloads_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE;
ALTER TABLE "downloads" ADD CONSTRAINT "downloads_productId_fkey" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE CASCADE;
ALTER TABLE "downloads" ADD CONSTRAINT "downloads_productFileId_fkey" FOREIGN KEY ("productFileId") REFERENCES "product_files"("id") ON DELETE CASCADE;
ALTER TABLE "downloads" ADD CONSTRAINT "downloads_versionId_fkey" FOREIGN KEY ("versionId") REFERENCES "product_versions"("id") ON DELETE SET NULL;
ALTER TABLE "downloads" ADD CONSTRAINT "downloads_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "orders"("id") ON DELETE SET NULL;
ALTER TABLE "downloads" ADD CONSTRAINT "downloads_licenseId_fkey" FOREIGN KEY ("licenseId") REFERENCES "product_licenses"("id") ON DELETE SET NULL;
