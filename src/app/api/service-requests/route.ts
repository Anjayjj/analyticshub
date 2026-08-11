import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { ServiceRequestService } from "@/features/service-request/services/service-request-service";
import { ServiceRequestStatus } from "@prisma/client";

export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const status = searchParams.get("status") as ServiceRequestStatus | undefined;
    const leadId = searchParams.get("leadId") || undefined;

    const { serviceRequests, total } = await ServiceRequestService.getServiceRequests({
      page,
      limit,
      status,
      leadId,
    });

    return NextResponse.json({ serviceRequests, total, page, limit });
  } catch (error) {
    console.error("Error fetching service requests:", error);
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
    const { leadId, serviceType, description, budgetRange, timeline } = body;

    if (!leadId || !serviceType) {
      return NextResponse.json({ error: "Lead ID and service type are required" }, { status: 400 });
    }

    const serviceRequest = await ServiceRequestService.createServiceRequest({
      leadId,
      serviceType,
      description,
      budgetRange,
      timeline,
      userId: session.user.id,
    });

    return NextResponse.json(serviceRequest, { status: 201 });
  } catch (error) {
    console.error("Error creating service request:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
