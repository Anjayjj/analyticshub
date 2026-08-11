import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/config/db";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, name: true, email: true } },
        items: { include: { product: { select: { id: true, title: true, slug: true } } } },
        payments: { orderBy: { createdAt: "desc" } },
        invoices: true,
        licenses: true,
        entitlements: true,
        histories: { orderBy: { createdAt: "desc" } },
      },
    });

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    return NextResponse.json(order);
  } catch (error) {
    console.error("Error fetching admin order:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
