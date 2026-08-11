import { prisma } from "@/config/db";
import { LeadSource, LeadStatus, LeadScoreCategory, ActivityType, ConsultationStatus } from "@prisma/client";

export interface CreateLeadInput {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  jobTitle?: string;
  source?: LeadSource;
  notes?: string;
  consentGiven?: boolean;
  consentVersion?: string;
  userId?: string;
}

export interface UpdateLeadInput {
  name?: string;
  phone?: string;
  company?: string;
  jobTitle?: string;
  source?: LeadSource;
  status?: LeadStatus;
  score?: number;
  scoreCategory?: LeadScoreCategory;
  notes?: string;
  assignedTo?: string;
  lastContactAt?: Date;
}

export interface LeadWithRelations {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  jobTitle: string | null;
  source: LeadSource;
  status: LeadStatus;
  score: number;
  scoreCategory: LeadScoreCategory;
  notes: string | null;
  consentGiven: boolean;
  consentAt: Date | null;
  consentVersion: string | null;
  lastContactAt: Date | null;
  assignedTo: string | null;
  userId: string | null;
  createdAt: Date;
  updatedAt: Date;
  user?: {
    id: string;
    email: string;
    name: string | null;
  } | null;
  assignedUser?: {
    id: string;
    email: string;
    name: string | null;
  } | null;
  consultations: any[];
  serviceRequests: any[];
  activities: any[];
  notes_lead: any[];
}

export class LeadService {
  static SCORE_RULES = {
    FREE_TEMPLATE_DOWNLOAD: 5,
    PREMIUM_PURCHASE: 10,
    SERVICE_PAGE_VIEW: 5,
    CONSULTATION_BOOKING: 20,
    CONSULTATION_COMPLETED: 30,
    CUSTOM_REQUEST: 40,
    HIGH_VALUE_PURCHASE: 20,
  } as const;

  static SCORE_THRESHOLDS = {
    COLD: 0,
    WARM: 10,
    HOT: 25,
    QUALIFIED: 50,
  } as const;

  static async createLead(input: CreateLeadInput): Promise<LeadWithRelations> {
    const existingLead = await prisma.lead.findFirst({
      where: { email: input.email.toLowerCase() },
    });

    if (existingLead) {
      return existingLead as LeadWithRelations;
    }

    const score = this.calculateInitialScore(input.source);
    const scoreCategory = this.getScoreCategory(score);

    const lead = await prisma.lead.create({
      data: {
        name: input.name,
        email: input.email.toLowerCase(),
        phone: input.phone,
        company: input.company,
        jobTitle: input.jobTitle,
        source: input.source || LeadSource.UNKNOWN,
        score,
        scoreCategory,
        notes: input.notes,
        consentGiven: input.consentGiven || false,
        consentAt: input.consentGiven ? new Date() : null,
        consentVersion: input.consentVersion,
        userId: input.userId,
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
        assignedUser: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
        consultations: true,
        serviceRequests: true,
        activities: true,
        notes_lead: true,
      },
    });

    await this.createActivity(lead.id, {
      type: ActivityType.NOTE,
      title: "Lead Created",
      description: `Lead captured from ${input.source || 'unknown source'}`,
      userId: input.userId,
    });

    return lead as LeadWithRelations;
  }

  static async getLeadById(id: string): Promise<LeadWithRelations | null> {
    const lead = await prisma.lead.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
        assignedUser: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
        consultations: true,
        serviceRequests: true,
        activities: {
          orderBy: { createdAt: "desc" },
        },
        notes_lead: {
          orderBy: { createdAt: "desc" },
        },
      },
    });

    return lead as LeadWithRelations | null;
  }

  static async getLeads(options: {
    page?: number;
    limit?: number;
    status?: LeadStatus;
    source?: LeadSource;
    assignedTo?: string;
    search?: string;
  } = {}): Promise<{ leads: LeadWithRelations[]; total: number }> {
    const { page = 1, limit = 20, status, source, assignedTo, search } = options;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (status) where.status = status;
    if (source) where.source = source;
    if (assignedTo) where.assignedTo = assignedTo;
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
        { company: { contains: search, mode: "insensitive" } },
      ];
    }

    const [leads, total] = await Promise.all([
      prisma.lead.findMany({
        where,
        include: {
          user: {
            select: {
              id: true,
              email: true,
              name: true,
            },
          },
          assignedUser: {
            select: {
              id: true,
              email: true,
              name: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      prisma.lead.count({ where }),
    ]);

    return { leads: leads as LeadWithRelations[], total };
  }

  static async updateLead(id: string, input: UpdateLeadInput): Promise<LeadWithRelations> {
    const lead = await prisma.lead.update({
      where: { id },
      data: {
        ...input,
        updatedAt: new Date(),
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
        assignedUser: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
        consultations: true,
        serviceRequests: true,
        activities: true,
        notes_lead: true,
      },
    });

    return lead as LeadWithRelations;
  }

  static async linkToUser(leadId: string, userId: string): Promise<LeadWithRelations> {
    const lead = await prisma.lead.update({
      where: { id: leadId },
      data: {
        userId,
        updatedAt: new Date(),
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
        assignedUser: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
        consultations: true,
        serviceRequests: true,
        activities: true,
        notes_lead: true,
      },
    });

    return lead as LeadWithRelations;
  }

  static async addScore(leadId: string, points: number, reason: string, userId?: string): Promise<LeadWithRelations> {
    const lead = await prisma.lead.findUnique({
      where: { id: leadId },
    });

    if (!lead) {
      throw new Error("Lead not found");
    }

    const newScore = lead.score + points;
    const newScoreCategory = this.getScoreCategory(newScore);

    const updatedLead = await prisma.lead.update({
      where: { id: leadId },
      data: {
        score: newScore,
        scoreCategory: newScoreCategory,
        lastContactAt: new Date(),
        updatedAt: new Date(),
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
        assignedUser: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
        consultations: true,
        serviceRequests: true,
        activities: true,
        notes_lead: true,
      },
    });

    await this.createActivity(leadId, {
      type: ActivityType.PURCHASE,
      title: `Score increased by ${points}`,
      description: reason,
      userId,
    });

    return updatedLead as LeadWithRelations;
  }

  static async createActivity(leadId: string, data: {
    type: ActivityType;
    title: string;
    description?: string;
    userId?: string;
    metadata?: Record<string, unknown>;
  }): Promise<any> {
    return prisma.leadActivity.create({
      data: {
        leadId,
        userId: data.userId,
        type: data.type,
        title: data.title,
        description: data.description,
        metadata: data.metadata as any,
      },
    });
  }

  static async addNote(leadId: string, userId: string, content: string, isInternal: boolean = false): Promise<any> {
    const note = await prisma.leadNote.create({
      data: {
        leadId,
        userId,
        content,
        isInternal,
      },
    });

    await this.createActivity(leadId, {
      type: isInternal ? ActivityType.NOTE : ActivityType.NOTE,
      title: isInternal ? "Internal note added" : "Note added",
      description: content,
      userId,
    });

    return note;
  }

  static getScoreCategory(score: number): LeadScoreCategory {
    if (score >= 50) return LeadScoreCategory.QUALIFIED;
    if (score >= 25) return LeadScoreCategory.HOT;
    if (score >= 10) return LeadScoreCategory.WARM;
    return LeadScoreCategory.COLD;
  }

  private static calculateInitialScore(source: LeadSource | undefined): number {
    if (!source) return 0;

    switch (source) {
      case LeadSource.FREE_TEMPLATE:
        return this.SCORE_RULES.FREE_TEMPLATE_DOWNLOAD;
      case LeadSource.PREMIUM_TEMPLATE:
        return this.SCORE_RULES.PREMIUM_PURCHASE;
      case LeadSource.CONSULTATION:
        return this.SCORE_RULES.CONSULTATION_BOOKING;
      case LeadSource.WEBSITE:
      case LeadSource.BLOG:
      case LeadSource.SEO:
      case LeadSource.SOCIAL_MEDIA:
      case LeadSource.REFERRAL:
      case LeadSource.WHATSAPP:
      case LeadSource.EMAIL:
      case LeadSource.UNKNOWN:
      default:
        return 0;
    }
  }

  static async getLeadStats(): Promise<{
    total: number;
    new: number;
    qualified: number;
    hot: number;
    consultations: number;
    conversionRate: number;
    wonDeals: number;
    pipelineValue: number;
  }> {
    const [
      total,
      newLeads,
      qualifiedLeads,
      hotLeads,
      consultations,
      wonDeals,
    ] = await Promise.all([
      prisma.lead.count(),
      prisma.lead.count({ where: { status: LeadStatus.NEW } }),
      prisma.lead.count({ where: { status: LeadStatus.QUALIFIED } }),
      prisma.lead.count({ where: { scoreCategory: LeadScoreCategory.HOT } }),
      prisma.consultation.count({
        where: {
          status: {
            in: [ConsultationStatus.REQUESTED, ConsultationStatus.CONFIRMED],
          },
        },
      }),
      prisma.lead.count({ where: { status: LeadStatus.WON } }),
    ]);

    const conversionRate = total > 0 ? (wonDeals / total) * 100 : 0;

    return {
      total,
      new: newLeads,
      qualified: qualifiedLeads,
      hot: hotLeads,
      consultations,
      conversionRate: Math.round(conversionRate * 100) / 100,
      wonDeals,
      pipelineValue: 0,
    };
  }
}
