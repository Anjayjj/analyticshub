"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LicenseStatusBadge } from "@/components/features/license-status-badge";
import { Key, Calendar, Shield } from "lucide-react";
import type { License } from "@/features/license/types/license";

interface LicenseCardProps {
  license: License;
}

export function LicenseCard({ license }: LicenseCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{license.product.title}</CardTitle>
          <LicenseStatusBadge status={license.status} />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center space-x-2 text-sm">
          <Key className="h-4 w-4 text-muted-foreground" />
          <code className="rounded bg-muted px-2 py-1 font-mono text-xs">{license.licenseKey || "N/A"}</code>
        </div>

        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Shield className="h-4 w-4" />
          <span>{license.type}</span>
        </div>

        {license.expiresAt && (
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>Expires {new Date(license.expiresAt).toLocaleDateString()}</span>
          </div>
        )}

        <div className="text-muted-foreground text-sm">
          {license.downloadCount} / {license.maxDownloads ?? "∞"} downloads
        </div>
      </CardContent>
    </Card>
  );
}
