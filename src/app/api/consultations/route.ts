import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { ConsultationService } from "@/features/consultation/services/consultation-service";
import { ConsultationStatus } from "@prisma/client";

export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const status = searchParams.get("status") as ConsultationStatus | undefined;
    const typeId = searchParams.get("typeId") || undefined;
    const leadId = searchParams.get("leadId") || undefined;

    const { consultations, total } = await ConsultationService.getConsultations({
      page,
      limit,
      status,
      typeId,
      leadId,
    });

    return NextResponse.json({ consultations, total, page, limit });
  } catch (error) {
    console.error("Error fetching consultations:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { leadId, typeId, scheduledAt, duration, timezone, notes } = body;

    if (!leadId || !typeId || !scheduledAt || !duration || !timezone) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const consultation = await ConsultationService.createConsultation({
      leadId,
      typeId,
      scheduledAt: new Date(scheduledAt),
      duration,
      timezone,
      notes,
      userId: session.user.id,
    });

    return NextResponse.json(consultation, { status: 201 });
  } catch (error) {
    console.error("Error creating consultation:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
