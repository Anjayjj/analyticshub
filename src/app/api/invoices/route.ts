import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/config/db";
import { InvoiceService } from "@/features/invoice/services/invoice-service";

const invoiceService = new InvoiceService(prisma);

export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const status = searchParams.get("status") as "DRAFT" | "ISSUED" | "PAID" | "VOID" | "REFUNDED" | undefined;

    const isAdmin = session.user.role?.name === "ADMIN";
    
    if (isAdmin) {
      const search = searchParams.get("search") || undefined;
      const { invoices, total } = await invoiceService.getAllInvoices({ page, limit, status, search });
      return NextResponse.json({ invoices, total, page, limit });
    }

    const { invoices, total } = await invoiceService.getInvoicesByUserId(session.user.id, { page, limit, status });
    return NextResponse.json({ invoices, total, page, limit });
  } catch (error) {
    console.error("Error fetching invoices:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
