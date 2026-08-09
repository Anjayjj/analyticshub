"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ProductVersion } from "@prisma/client";

interface VersionSelectorProps {
  versions: ProductVersion[];
  currentVersion: string;
  onVersionChange: (versionId: string | null) => void;
}

export function VersionSelector({ versions, currentVersion, onVersionChange }: VersionSelectorProps) {
  return (
    <Select value={currentVersion} onValueChange={onVersionChange}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Select version" />
      </SelectTrigger>
      <SelectContent>
        {versions.map((version) => (
          <SelectItem key={version.id} value={version.id}>
            {version.version}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
