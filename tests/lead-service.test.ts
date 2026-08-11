import { describe, it, expect, vi, beforeEach } from "vitest";
import { LeadService } from "@/features/lead/services/lead-service";

describe("LeadService", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("calculateInitialScore", () => {
    it("should return correct score for free template download", () => {
      const score = (LeadService as any).calculateInitialScore("FREE_TEMPLATE");
      expect(score).toBe(5);
    });

    it("should return correct score for premium purchase", () => {
      const score = (LeadService as any).calculateInitialScore("PREMIUM_TEMPLATE");
      expect(score).toBe(10);
    });

    it("should return correct score for consultation booking", () => {
      const score = (LeadService as any).calculateInitialScore("CONSULTATION");
      expect(score).toBe(20);
    });

    it("should return 0 for unknown source", () => {
      const score = (LeadService as any).calculateInitialScore("UNKNOWN");
      expect(score).toBe(0);
    });
  });

  describe("getScoreCategory", () => {
    it("should return COLD for score 0", () => {
      const category = (LeadService as any).getScoreCategory(0);
      expect(category).toBe("COLD");
    });

    it("should return WARM for score 10", () => {
      const category = (LeadService as any).getScoreCategory(10);
      expect(category).toBe("WARM");
    });

    it("should return HOT for score 25", () => {
      const category = (LeadService as any).getScoreCategory(25);
      expect(category).toBe("HOT");
    });

    it("should return QUALIFIED for score 50", () => {
      const category = (LeadService as any).getScoreCategory(50);
      expect(category).toBe("QUALIFIED");
    });
  });

  describe("SCORE_RULES", () => {
    it("should have defined score rules", () => {
      const rules = (LeadService as any).SCORE_RULES;
      expect(rules.FREE_TEMPLATE_DOWNLOAD).toBe(5);
      expect(rules.PREMIUM_PURCHASE).toBe(10);
      expect(rules.CONSULTATION_BOOKING).toBe(20);
      expect(rules.CONSULTATION_COMPLETED).toBe(30);
      expect(rules.CUSTOM_REQUEST).toBe(40);
    });
  });

  describe("SCORE_THRESHOLDS", () => {
    it("should have correct thresholds", () => {
      const thresholds = (LeadService as any).SCORE_THRESHOLDS;
      expect(thresholds.COLD).toBe(0);
      expect(thresholds.WARM).toBe(10);
      expect(thresholds.HOT).toBe(25);
      expect(thresholds.QUALIFIED).toBe(50);
    });
  });
});
