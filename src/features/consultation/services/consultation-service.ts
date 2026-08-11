import { prisma } from "@/config/db";
import { ConsultationStatus, ActivityType, ConsultationType as PrismaConsultationType } from "@prisma/client";

export interface CreateConsultationInput {
  leadId: string;
  typeId: string;
  scheduledAt: Date;
  duration: number;
  timezone: string;
  notes?: string;
  userId?: string;
}

export interface UpdateConsultationInput {
  status?: ConsultationStatus;
  scheduledAt?: Date;
  duration?: number;
  timezone?: string;
  notes?: string;
  meetingUrl?: string;
}

export interface ConsultationWithRelations {
  id: string;
  leadId: string;
  userId: string | null;
  typeId: string;
  status: ConsultationStatus;
  scheduledAt: Date;
  duration: number;
  timezone: string;
  notes: string | null;
  meetingUrl: string | null;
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
  type: PrismaConsultationType;
}

export interface BookingProvider {
  getAvailability(typeId: string, date: Date): Promise<Array<{ start: Date; end: Date }>>;
  createBooking(consultationId: string, scheduledAt: Date, duration: number, timezone: string): Promise<{ meetingUrl?: string }>;
  cancelBooking(consultationId: string): Promise<void>;
  rescheduleBooking(consultationId: string, newScheduledAt: Date): Promise<{ meetingUrl?: string }>;
}

export class ConsultationService {
  static async createConsultation(input: CreateConsultationInput): Promise<ConsultationWithRelations> {
    const consultation = await prisma.consultation.create({
      data: {
        leadId: input.leadId,
        userId: input.userId,
        typeId: input.typeId,
        status: ConsultationStatus.REQUESTED,
        scheduledAt: input.scheduledAt,
        duration: input.duration,
        timezone: input.timezone,
        notes: input.notes,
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
        type: true,
      },
    });

    return consultation as ConsultationWithRelations;
  }

  static async getConsultationById(id: string): Promise<ConsultationWithRelations | null> {
    const consultation = await prisma.consultation.findUnique({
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
        type: true,
      },
    });

    return consultation as ConsultationWithRelations | null;
  }

  static async getConsultations(options: {
    page?: number;
    limit?: number;
    status?: ConsultationStatus;
    typeId?: string;
    leadId?: string;
    userId?: string;
  } = {}): Promise<{ consultations: ConsultationWithRelations[]; total: number }> {
    const { page = 1, limit = 20, status, typeId, leadId, userId } = options;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (status) where.status = status;
    if (typeId) where.typeId = typeId;
    if (leadId) where.leadId = leadId;
    if (userId) where.userId = userId;

    const [consultations, total] = await Promise.all([
      prisma.consultation.findMany({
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
          type: true,
        },
        orderBy: { scheduledAt: "desc" },
        skip,
        take: limit,
      }),
      prisma.consultation.count({ where }),
    ]);

    return { consultations: consultations as ConsultationWithRelations[], total };
  }

  static async updateConsultation(id: string, input: UpdateConsultationInput): Promise<ConsultationWithRelations> {
    const consultation = await prisma.consultation.update({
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
        type: true,
      },
    });

    return consultation as ConsultationWithRelations;
  }

  static async cancelConsultation(id: string, reason?: string): Promise<ConsultationWithRelations> {
    const consultation = await prisma.consultation.update({
      where: { id },
      data: {
        status: ConsultationStatus.CANCELLED,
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
        type: true,
      },
    });

    return consultation as ConsultationWithRelations;
  }

  static async confirmConsultation(id: string, meetingUrl?: string): Promise<ConsultationWithRelations> {
    const consultation = await prisma.consultation.update({
      where: { id },
      data: {
        status: ConsultationStatus.CONFIRMED,
        meetingUrl,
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
        type: true,
      },
    });

    return consultation as ConsultationWithRelations;
  }

  static async getConsultationTypes(): Promise<PrismaConsultationType[]> {
    return prisma.consultationType.findMany({
      where: { isActive: true },
      orderBy: { duration: "asc" },
    });
  }

  static async createConsultationType(data: {
    name: string;
    duration: number;
    description?: string;
  }): Promise<PrismaConsultationType> {
    return prisma.consultationType.create({
      data: {
        name: data.name,
        duration: data.duration,
        description: data.description,
      },
    });
  }

  static canCancel(consultation: ConsultationWithRelations): boolean {
    const cancellableStatuses = [
      "REQUESTED",
      "CONFIRMED",
      "RESCHEDULED",
    ] as const;
    return cancellableStatuses.includes(consultation.status as typeof cancellableStatuses[number]);
  }

  static canReschedule(consultation: ConsultationWithRelations): boolean {
    const reschedulableStatuses = [
      "REQUESTED",
      "CONFIRMED",
    ] as const;
    return reschedulableStatuses.includes(consultation.status as typeof reschedulableStatuses[number]);
  }
}
