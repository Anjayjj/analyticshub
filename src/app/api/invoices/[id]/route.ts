import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/config/db";
import { InvoiceService } from "@/features/invoice/services/invoice-service";

const invoiceService = new InvoiceService(prisma);

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const invoice = await invoiceService.getInvoiceById(id);
    if (!invoice) {
      return NextResponse.json({ error: "Invoice not found" }, { status: 404 });
    }

    const canAccess = await invoiceService.canUserAccessInvoice(session.user.id, id);
    if (!canAccess) {
      const isAdmin = session.user.role?.name === "ADMIN";
      if (!isAdmin) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
    }

    return NextResponse.json(invoice);
  } catch (error) {
    console.error("Error fetching invoice:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const invoice = await invoiceService.getInvoiceById(id);
    if (!invoice) {
      return NextResponse.json({ error: "Invoice not found" }, { status: 404 });
    }

    const isAdmin = session.user.role?.name === "ADMIN";
    if (!isAdmin) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    if (body.action === "void") {
      const voided = await invoiceService.voidInvoice(id);
      return NextResponse.json(voided);
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Error processing invoice action:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
