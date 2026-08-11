-- Create enums
CREATE TYPE "LeadSource" AS ENUM ('WEBSITE', 'FREE_TEMPLATE', 'PREMIUM_TEMPLATE', 'BLOG', 'SEO', 'SOCIAL_MEDIA', 'REFERRAL', 'CONSULTATION', 'WHATSAPP', 'EMAIL', 'UNKNOWN');
CREATE TYPE "LeadStatus" AS ENUM ('NEW', 'CONTACTED', 'QUALIFIED', 'PROPOSAL', 'NEGOTIATION', 'WON', 'LOST', 'ARCHIVED');
CREATE TYPE "LeadScoreCategory" AS ENUM ('COLD', 'WARM', 'HOT', 'QUALIFIED');
CREATE TYPE "ConsultationStatus" AS ENUM ('REQUESTED', 'CONFIRMED', 'RESCHEDULED', 'COMPLETED', 'CANCELLED', 'NO_SHOW');
CREATE TYPE "ServiceRequestStatus" AS ENUM ('NEW', 'REVIEWING', 'CONTACTED', 'QUOTED', 'ACCEPTED', 'REJECTED', 'COMPLETED');
CREATE TYPE "ActivityType" AS ENUM ('NOTE', 'EMAIL', 'CALL', 'WHATSAPP', 'MEETING', 'STATUS_CHANGE', 'PURCHASE', 'BOOKING');

-- Create leads table
CREATE TABLE "leads" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "company" TEXT,
    "jobTitle" TEXT,
    "source" "LeadSource" NOT NULL DEFAULT 'UNKNOWN',
    "status" "LeadStatus" NOT NULL DEFAULT 'NEW',
    "score" INTEGER NOT NULL DEFAULT 0,
    "scoreCategory" "LeadScoreCategory" NOT NULL DEFAULT 'COLD',
    "notes" TEXT,
    "consentGiven" BOOLEAN NOT NULL DEFAULT false,
    "consentAt" TIMESTAMP,
    "consentVersion" TEXT,
    "lastContactAt" TIMESTAMP,
    "assignedTo" TEXT,
    "userId" TEXT,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "leads_pkey" PRIMARY KEY ("id")
);

-- Create lead_notes table
CREATE TABLE "lead_notes" (
    "id" TEXT NOT NULL,
    "leadId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "isInternal" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "lead_notes_pkey" PRIMARY KEY ("id")
);

-- Create lead_activities table
CREATE TABLE "lead_activities" (
    "id" TEXT NOT NULL,
    "leadId" TEXT NOT NULL,
    "userId" TEXT,
    "type" "ActivityType" NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "metadata" JSONB,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "lead_activities_pkey" PRIMARY KEY ("id")
);

-- Create consultation_types table
CREATE TABLE "consultation_types" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "duration" INTEGER NOT NULL,
    "description" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "consultation_types_pkey" PRIMARY KEY ("id")
);

-- Create consultations table
CREATE TABLE "consultations" (
    "id" TEXT NOT NULL,
    "leadId" TEXT NOT NULL,
    "userId" TEXT,
    "typeId" TEXT NOT NULL,
    "status" "ConsultationStatus" NOT NULL DEFAULT 'REQUESTED',
    "scheduledAt" TIMESTAMP NOT NULL,
    "duration" INTEGER NOT NULL,
    "timezone" TEXT NOT NULL,
    "notes" TEXT,
    "meetingUrl" TEXT,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "consultations_pkey" PRIMARY KEY ("id")
);

-- Create service_requests table
CREATE TABLE "service_requests" (
    "id" TEXT NOT NULL,
    "leadId" TEXT NOT NULL,
    "userId" TEXT,
    "serviceType" TEXT NOT NULL,
    "description" TEXT,
    "budgetRange" TEXT,
    "timeline" TEXT,
    "status" "ServiceRequestStatus" NOT NULL DEFAULT 'NEW',
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "service_requests_pkey" PRIMARY KEY ("id")
);

-- Create indexes
CREATE UNIQUE INDEX IF NOT EXISTS "leads_email_key" ON "leads"("email");
CREATE UNIQUE INDEX IF NOT EXISTS "consultation_types_name_key" ON "consultation_types"("name");

CREATE INDEX IF NOT EXISTS "leads_email_idx" ON "leads"("email");
CREATE INDEX IF NOT EXISTS "leads_status_idx" ON "leads"("status");
CREATE INDEX IF NOT EXISTS "leads_source_idx" ON "leads"("source");
CREATE INDEX IF NOT EXISTS "leads_score_idx" ON "leads"("score");
CREATE INDEX IF NOT EXISTS "leads_assignedTo_idx" ON "leads"("assignedTo");
CREATE INDEX IF NOT EXISTS "leads_createdAt_idx" ON "leads"("createdAt");
CREATE INDEX IF NOT EXISTS "leads_userId_idx" ON "leads"("userId");

CREATE INDEX IF NOT EXISTS "lead_notes_leadId_idx" ON "lead_notes"("leadId");
CREATE INDEX IF NOT EXISTS "lead_notes_userId_idx" ON "lead_notes"("userId");

CREATE INDEX IF NOT EXISTS "lead_activities_leadId_idx" ON "lead_activities"("leadId");
CREATE INDEX IF NOT EXISTS "lead_activities_type_idx" ON "lead_activities"("type");
CREATE INDEX IF NOT EXISTS "lead_activities_createdAt_idx" ON "lead_activities"("createdAt");

CREATE INDEX IF NOT EXISTS "consultations_leadId_idx" ON "consultations"("leadId");
CREATE INDEX IF NOT EXISTS "consultations_userId_idx" ON "consultations"("userId");
CREATE INDEX IF NOT EXISTS "consultations_typeId_idx" ON "consultations"("typeId");
CREATE INDEX IF NOT EXISTS "consultations_status_idx" ON "consultations"("status");
CREATE INDEX IF NOT EXISTS "consultations_scheduledAt_idx" ON "consultations"("scheduledAt");

CREATE INDEX IF NOT EXISTS "service_requests_leadId_idx" ON "service_requests"("leadId");
CREATE INDEX IF NOT EXISTS "service_requests_userId_idx" ON "service_requests"("userId");
CREATE INDEX IF NOT EXISTS "service_requests_status_idx" ON "service_requests"("status");
CREATE INDEX IF NOT EXISTS "service_requests_createdAt_idx" ON "service_requests"("createdAt");

-- Add foreign keys
ALTER TABLE "leads" ADD CONSTRAINT "leads_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE SET NULL;
ALTER TABLE "leads" ADD CONSTRAINT "leads_assignedTo_fkey" FOREIGN KEY ("assignedTo") REFERENCES "users"("id") ON DELETE SET NULL;

ALTER TABLE "lead_notes" ADD CONSTRAINT "lead_notes_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES "leads"("id") ON DELETE CASCADE;
ALTER TABLE "lead_notes" ADD CONSTRAINT "lead_notes_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE RESTRICT;

ALTER TABLE "lead_activities" ADD CONSTRAINT "lead_activities_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES "leads"("id") ON DELETE CASCADE;

ALTER TABLE "consultations" ADD CONSTRAINT "consultations_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES "leads"("id") ON DELETE CASCADE;
ALTER TABLE "consultations" ADD CONSTRAINT "consultations_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE SET NULL;
ALTER TABLE "consultations" ADD CONSTRAINT "consultations_typeId_fkey" FOREIGN KEY ("typeId") REFERENCES "consultation_types"("id") ON DELETE RESTRICT;

ALTER TABLE "service_requests" ADD CONSTRAINT "service_requests_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES "leads"("id") ON DELETE CASCADE;
ALTER TABLE "service_requests" ADD CONSTRAINT "service_requests_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE SET NULL;
