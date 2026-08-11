import { describe, it, expect, vi, beforeEach } from "vitest";
import { ConsultationService } from "@/features/consultation/services/consultation-service";
import { ConsultationStatus } from "@prisma/client";

describe("ConsultationService", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("canCancel", () => {
    it("should allow cancellation for REQUESTED status", () => {
      const consultation = { status: ConsultationStatus.REQUESTED } as any;
      expect(ConsultationService.canCancel(consultation)).toBe(true);
    });

    it("should allow cancellation for CONFIRMED status", () => {
      const consultation = { status: ConsultationStatus.CONFIRMED } as any;
      expect(ConsultationService.canCancel(consultation)).toBe(true);
    });

    it("should allow cancellation for RESCHEDULED status", () => {
      const consultation = { status: ConsultationStatus.RESCHEDULED } as any;
      expect(ConsultationService.canCancel(consultation)).toBe(true);
    });

    it("should not allow cancellation for COMPLETED status", () => {
      const consultation = { status: ConsultationStatus.COMPLETED } as any;
      expect(ConsultationService.canCancel(consultation)).toBe(false);
    });

    it("should not allow cancellation for CANCELLED status", () => {
      const consultation = { status: ConsultationStatus.CANCELLED } as any;
      expect(ConsultationService.canCancel(consultation)).toBe(false);
    });

    it("should not allow cancellation for NO_SHOW status", () => {
      const consultation = { status: ConsultationStatus.NO_SHOW } as any;
      expect(ConsultationService.canCancel(consultation)).toBe(false);
    });
  });

  describe("canReschedule", () => {
    it("should allow rescheduling for REQUESTED status", () => {
      const consultation = { status: ConsultationStatus.REQUESTED } as any;
      expect(ConsultationService.canReschedule(consultation)).toBe(true);
    });

    it("should allow rescheduling for CONFIRMED status", () => {
      const consultation = { status: ConsultationStatus.CONFIRMED } as any;
      expect(ConsultationService.canReschedule(consultation)).toBe(true);
    });

    it("should not allow rescheduling for COMPLETED status", () => {
      const consultation = { status: ConsultationStatus.COMPLETED } as any;
      expect(ConsultationService.canReschedule(consultation)).toBe(false);
    });

    it("should not allow rescheduling for CANCELLED status", () => {
      const consultation = { status: ConsultationStatus.CANCELLED } as any;
      expect(ConsultationService.canReschedule(consultation)).toBe(false);
    });
  });
});
