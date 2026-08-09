import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { DownloadAuthorizationService } from "@/features/download/services/download-service";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ productFileId: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: "UNAUTHORIZED" }, { status: 401 });
    }

    const { productFileId } = await params;
    const body = await request.json();
    const { licenseId } = body;

    const result = await DownloadAuthorizationService.authorizeDownload(
      session.user.id,
      productFileId,
      licenseId
    );

    if (!result.authorized) {
      return NextResponse.json(
        { success: false, error: result.error || "DOWNLOAD_DENIED" },
        { status: 403 }
      );
    }

    return NextResponse.json({
      success: true,
      downloadId: result.download.id,
      message: "Download authorized",
    });
  } catch {
    return NextResponse.json({ success: false, error: "INTERNAL_ERROR" }, { status: 500 });
  }
}
