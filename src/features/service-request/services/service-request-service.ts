import { prisma } from "@/config/db";
import { ServiceRequestStatus, ActivityType } from "@prisma/client";

export interface CreateServiceRequestInput {
  leadId: string;
  serviceType: string;
  description?: string;
  budgetRange?: string;
  timeline?: string;
  userId?: string;
}

export interface UpdateServiceRequestInput {
  serviceType?: string;
  description?: string;
  budgetRange?: string;
  timeline?: string;
  status?: ServiceRequestStatus;
}

export interface ServiceRequestWithRelations {
  id: string;
  leadId: string;
  userId: string | null;
  serviceType: string;
  description: string | null;
  budgetRange: string | null;
  timeline: string | null;
  status: ServiceRequestStatus;
  createdAt: Date;
  updatedAt: Date;
  lead: {
    id: string;
    name: string;
    email: string;
    phone: string | null;
    company: string | null;
  };
  user?: {
    id: string;
    email: string;
    name: string | null;
  } | null;
}

export class ServiceRequestService {
  static async createServiceRequest(input: CreateServiceRequestInput): Promise<ServiceRequestWithRelations> {
    const serviceRequest = await prisma.serviceRequest.create({
      data: {
        leadId: input.leadId,
        userId: input.userId,
        serviceType: input.serviceType,
        description: input.description,
        budgetRange: input.budgetRange,
        timeline: input.timeline,
        status: ServiceRequestStatus.NEW,
      },
      include: {
        lead: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            company: true,
          },
        },
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    });

    return serviceRequest as ServiceRequestWithRelations;
  }

  static async getServiceRequestById(id: string): Promise<ServiceRequestWithRelations | null> {
    const serviceRequest = await prisma.serviceRequest.findUnique({
      where: { id },
      include: {
        lead: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            company: true,
          },
        },
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    });

    return serviceRequest as ServiceRequestWithRelations | null;
  }

  static async getServiceRequests(options: {
    page?: number;
    limit?: number;
    status?: ServiceRequestStatus;
    leadId?: string;
    userId?: string;
  } = {}): Promise<{ serviceRequests: ServiceRequestWithRelations[]; total: number }> {
    const { page = 1, limit = 20, status, leadId, userId } = options;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (status) where.status = status;
    if (leadId) where.leadId = leadId;
    if (userId) where.userId = userId;

    const [serviceRequests, total] = await Promise.all([
      prisma.serviceRequest.findMany({
        where,
        include: {
          lead: {
            select: {
              id: true,
              name: true,
              email: true,
              phone: true,
              company: true,
            },
          },
          user: {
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
      prisma.serviceRequest.count({ where }),
    ]);

    return { serviceRequests: serviceRequests as ServiceRequestWithRelations[], total };
  }

  static async updateServiceRequest(id: string, input: UpdateServiceRequestInput): Promise<ServiceRequestWithRelations> {
    const serviceRequest = await prisma.serviceRequest.update({
      where: { id },
      data: {
        ...input,
        updatedAt: new Date(),
      },
      include: {
        lead: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            company: true,
          },
        },
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    });

    return serviceRequest as ServiceRequestWithRelations;
  }
}
