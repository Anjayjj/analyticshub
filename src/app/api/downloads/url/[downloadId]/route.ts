import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/config/db";
import { DownloadAuthorizationService } from "@/features/download/services/download-service";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ downloadId: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: "UNAUTHORIZED" }, { status: 401 });
    }

    const { downloadId } = await params;

    const download = await prisma.download.findUnique({
      where: { id: downloadId },
    });

    if (!download || download.userId !== session.user.id) {
      return NextResponse.json({ success: false, error: "DOWNLOAD_NOT_FOUND" }, { status: 404 });
    }

    const result = await DownloadAuthorizationService.createSignedUrl(downloadId);

    if (!result.url) {
      return NextResponse.json({ success: false, error: result.error || "FAILED_TO_CREATE_URL" }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      url: result.url,
      expiresIn: 3600,
    });
  } catch {
    return NextResponse.json({ success: false, error: "INTERNAL_ERROR" }, { status: 500 });
  }
}
