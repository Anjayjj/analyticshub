import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { LeadService } from "@/features/lead/services/lead-service";
import { LeadSource, LeadStatus } from "@prisma/client";

export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const status = searchParams.get("status") as LeadStatus | undefined;
    const source = searchParams.get("source") as LeadSource | undefined;
    const assignedTo = searchParams.get("assignedTo") || undefined;
    const search = searchParams.get("search") || undefined;

    const { leads, total } = await LeadService.getLeads({
      page,
      limit,
      status,
      source,
      assignedTo,
      search,
    });

    return NextResponse.json({ leads, total, page, limit });
  } catch (error) {
    console.error("Error fetching leads:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, company, jobTitle, source, notes, consentGiven, consentVersion } = body;

    if (!name || !email) {
      return NextResponse.json({ error: "Name and email are required" }, { status: 400 });
    }

    const lead = await LeadService.createLead({
      name,
      email,
      phone,
      company,
      jobTitle,
      source,
      notes,
      consentGiven,
      consentVersion,
    });

    return NextResponse.json(lead, { status: 201 });
  } catch (error) {
    console.error("Error creating lead:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
