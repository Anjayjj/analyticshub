import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { ConsultationService } from "@/features/consultation/services/consultation-service";
import { ConsultationStatus } from "@prisma/client";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const consultation = await ConsultationService.getConsultationById(id);

    if (!consultation) {
      return NextResponse.json({ error: "Consultation not found" }, { status: 404 });
    }

    return NextResponse.json(consultation);
  } catch (error) {
    console.error("Error fetching consultation:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const { action, meetingUrl } = body;

    if (action === "confirm") {
      const consultation = await ConsultationService.confirmConsultation(id, meetingUrl);
      return NextResponse.json(consultation);
    }

    if (action === "cancel") {
      const consultation = await ConsultationService.cancelConsultation(id);
      return NextResponse.json(consultation);
    }

    const consultation = await ConsultationService.updateConsultation(id, body);
    return NextResponse.json(consultation);
  } catch (error) {
    console.error("Error updating consultation:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
