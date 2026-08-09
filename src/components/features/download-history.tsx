"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Download as DownloadIcon } from "lucide-react";
import type { Download } from "@/features/download/types/download";

interface DownloadHistoryProps {
  downloads: Download[];
}

export function DownloadHistory({ downloads }: DownloadHistoryProps) {
  if (downloads.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Download History</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm">No downloads yet</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Download History</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>File</TableHead>
              <TableHead>Version</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {downloads.map((download) => (
              <TableRow key={download.id}>
                <TableCell>
                  <div className="flex items-center space-x-2">
                    <DownloadIcon className="h-4 w-4" />
                    <span>{download.productFile.originalFileName || download.productFile.name}</span>
                  </div>
                </TableCell>
                <TableCell>{download.version?.version || "N/A"}</TableCell>
                <TableCell>{new Date(download.createdAt).toLocaleDateString()}</TableCell>
                <TableCell>
                  <Badge variant={download.status === "COMPLETED" ? "default" : "secondary"}>
                    {download.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
