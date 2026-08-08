import { NextResponse } from "next/server";
import { requireAdmin } from "@/features/admin/utils/authorization";
import { updateProduct } from "@/features/admin/actions/product-actions";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const result = await requireAdmin();
    if (!result.authorized) {
      return NextResponse.json({ success: false, error: "UNAUTHORIZED" }, { status: 401 });
    }

    const { id } = await params;
    const formData = await request.formData();

    const result_action = await updateProduct(id, formData);

    if (!result_action.success) {
      return NextResponse.json(result_action, { status: 400 });
    }

    return NextResponse.json(result_action);
  } catch {
    return NextResponse.json({ success: false, error: "INTERNAL_ERROR" }, { status: 500 });
  }
}
