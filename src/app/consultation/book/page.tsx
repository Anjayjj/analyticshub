"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { ConsultationService } from "@/features/consultation/services/consultation-service";

export default function ConsultationBookPage() {
  const searchParams = useSearchParams();
  const typeId = searchParams.get("type") || "";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    timezone: "",
    preferredDate: "",
    preferredTime: "",
    mainProblem: "",
    dataSource: "",
    expectedOutcome: "",
    notes: "",
    consent: false,
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consent) {
      alert("Please provide consent to proceed.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          typeId,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
      }
    } catch (error) {
      console.error("Error booking consultation:", error);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="p-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Booking Request Received</h1>
          <p className="text-muted-foreground mb-6">
            Thank you for booking a consultation. We&apos;ll send you a confirmation email shortly.
          </p>
          <a href="/dashboard" className="text-primary hover:underline">
            Go to Dashboard
          </a>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="p-8">
        <h1 className="text-2xl font-bold mb-6">Book a Consultation</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Input
              placeholder="Your name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>
          <div>
            <Input
              type="email"
              placeholder="Email address"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>
          <div>
            <Input
              placeholder="Phone / WhatsApp"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
            />
          </div>
          <div>
            <Input
              placeholder="Company"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            />
          </div>
          <div>
            <select
              value={formData.timezone}
              onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
              required
              className="h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="">Select timezone</option>
              <option value="Asia/Jakarta">WIB (Indonesia)</option>
              <option value="Asia/Singapore">SGT (Singapore)</option>
              <option value="America/New_York">EST (New York)</option>
            </select>
          </div>
          <div>
            <Input
              type="date"
              value={formData.preferredDate}
              onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
              required
            />
          </div>
          <div>
            <Input
              type="time"
              value={formData.preferredTime}
              onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
              required
            />
          </div>
          <div>
            <select
              value={formData.mainProblem}
              onChange={(e) => setFormData({ ...formData, mainProblem: e.target.value })}
              required
              className="h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="">What is your main problem?</option>
              <option value="dashboard">Need Dashboard</option>
              <option value="cleaning">Need Data Cleaning</option>
              <option value="analysis">Need Data Analysis</option>
              <option value="automation">Need Automation</option>
              <option value="reporting">Need Reporting</option>
              <option value="consultation">Need Consultation</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <select
              value={formData.dataSource}
              onChange={(e) => setFormData({ ...formData, dataSource: e.target.value })}
              required
              className="h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="">What is your data source?</option>
              <option value="excel">Excel</option>
              <option value="csv">CSV</option>
              <option value="google_sheets">Google Sheets</option>
              <option value="database">Database</option>
              <option value="ecommerce">E-commerce</option>
              <option value="meta_ads">Meta Ads</option>
              <option value="erp">ERP</option>
              <option value="pos">POS</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <select
              value={formData.expectedOutcome}
              onChange={(e) => setFormData({ ...formData, expectedOutcome: e.target.value })}
              required
              className="h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="">What is your expected outcome?</option>
              <option value="dashboard">Dashboard</option>
              <option value="report">Report</option>
              <option value="insight">Business Insight</option>
              <option value="automation">Automation</option>
              <option value="cleaning">Data Cleaning</option>
              <option value="template">Custom Template</option>
              <option value="consultation">Consultation</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <Textarea
              placeholder="Additional notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
            />
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="consent"
              checked={formData.consent}
              onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
            />
            <label htmlFor="consent" className="text-sm text-muted-foreground">
              I agree to be contacted about products and services.
            </label>
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Booking..." : "Book Consultation"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
