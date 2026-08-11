import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { LeadService } from "@/features/lead/services/lead-service";

export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const stats = await LeadService.getLeadStats();

    return NextResponse.json(stats);
  } catch (error) {
    console.error("Error fetching CRM stats:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
