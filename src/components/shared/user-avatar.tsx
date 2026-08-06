"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface UserAvatarProps {
  src?: string | null;
  alt?: string;
  name?: string | null;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function UserAvatar({ src, alt, name, size = "md", className }: UserAvatarProps) {
  const initials = name
    ? name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "U";

  const sizeClasses = {
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-12 w-12 text-base",
  };

  if (src) {
    return (
      <div
        className={cn(
          "bg-muted relative overflow-hidden rounded-full",
          sizeClasses[size],
          className
        )}
      >
        <Image
          src={src}
          alt={alt || name || "User"}
          fill
          className="object-cover"
          sizes={size === "lg" ? "48px" : size === "md" ? "40px" : "32px"}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "bg-primary/10 text-primary flex items-center justify-center rounded-full font-medium",
        sizeClasses[size],
        className
      )}
    >
      {initials}
    </div>
  );
}
