import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, HardDrive, Shield } from "lucide-react";

interface FileInfoProps {
  name: string;
  originalFileName?: string;
  mimeType?: string;
  size?: string;
  checksum?: string;
  storageProvider: string;
}

export function FileInfo({ name, originalFileName, mimeType, size, checksum, storageProvider }: FileInfoProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <FileText className="h-5 w-5" />
          <span>File Information</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-muted-foreground text-sm">File Name</p>
          <p className="font-medium">{originalFileName || name}</p>
        </div>

        {mimeType && (
          <div>
            <p className="text-muted-foreground text-sm">MIME Type</p>
            <p className="font-medium">{mimeType}</p>
          </div>
        )}

        {size && (
          <div className="flex items-center space-x-2">
            <HardDrive className="h-4 w-4 text-muted-foreground" />
            <span>{size}</span>
          </div>
        )}

        <div className="flex items-center space-x-2">
          <Shield className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm">Stored on {storageProvider}</span>
        </div>

        {checksum && (
          <div>
            <p className="text-muted-foreground text-sm">Checksum</p>
            <code className="rounded bg-muted px-2 py-1 font-mono text-xs">{checksum}</code>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
