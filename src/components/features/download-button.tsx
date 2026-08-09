"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, Loader2 } from "lucide-react";

interface DownloadButtonProps {
  productId: string;
  entitlementId: string;
  versionId?: string;
}

export function DownloadButton({ productId, entitlementId, versionId }: DownloadButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDownload = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const authResponse = await fetch("/api/downloads/authorize/" + productId, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entitlementId }),
      });

      const authData = await authResponse.json();

      if (!authData.success) {
        setError(authData.error || "Failed to authorize download");
        return;
      }

      const urlResponse = await fetch("/api/downloads/url/" + authData.downloadId, {
        method: "POST",
      });

      const urlData = await urlResponse.json();

      if (!urlData.success) {
        setError(urlData.error || "Failed to create download URL");
        return;
      }

      window.open(urlData.url, "_blank");
    } catch {
      setError("An error occurred during download");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <Button onClick={handleDownload} disabled={isLoading}>
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Preparing...
          </>
        ) : (
          <>
            <Download className="mr-2 h-4 w-4" />
            Download
          </>
        )}
      </Button>
      {error && <p className="text-destructive mt-2 text-sm">{error}</p>}
    </div>
  );
}
