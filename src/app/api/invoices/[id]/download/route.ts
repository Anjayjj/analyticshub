import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/config/db";
import { InvoiceService } from "@/features/invoice/services/invoice-service";
import { InvoicePdfService } from "@/features/invoice/services/invoice-pdf-service";

const invoiceService = new InvoiceService(prisma);
const pdfService = new InvoicePdfService();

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

    const canAccess = await invoiceService.canUserAccessInvoice(session.user.id, id);
    if (!canAccess) {
      const isAdmin = session.user.role?.name === "ADMIN";
      if (!isAdmin) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
    }

    const pdfBuffer = await pdfService.generatePdf({
      invoice,
      platformName: process.env.NEXT_PUBLIC_APP_NAME || "Digital Platform",
    });

    return new NextResponse(pdfBuffer as unknown as BodyInit, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="invoice-${invoice.invoiceNumber}.pdf"`,
      },
    });
  } catch (error) {
    console.error("Error generating invoice PDF:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
