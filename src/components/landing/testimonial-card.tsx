import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface TestimonialCardProps {
  name: string;
  role: string;
  company: string;
  content: string;
  rating?: number;
  avatar?: string;
  className?: string;
}

export function TestimonialCard({
  name,
  role,
  company,
  content,
  rating = 5,
  avatar,
  className,
}: TestimonialCardProps) {
  return (
    <div
      className={cn(
        "border-border bg-card hover:border-primary/50 rounded-2xl border p-6 transition-all hover:shadow-lg",
        className
      )}
    >
      <div className="mb-4 flex gap-1">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
        ))}
      </div>
      <p className="mb-6 text-sm leading-relaxed">&ldquo;{content}&rdquo;</p>
      <div className="flex items-center gap-3">
        {avatar ? (
          <div className="bg-muted relative h-10 w-10 overflow-hidden rounded-full">
            <Image src={avatar} alt={name} fill className="object-cover" sizes="40px" />
          </div>
        ) : (
          <div className="bg-primary/10 text-primary flex h-10 w-10 items-center justify-center rounded-full font-semibold">
            {name.charAt(0)}
          </div>
        )}
        <div>
          <div className="text-sm font-medium">{name}</div>
          <div className="text-muted-foreground text-xs">
            {role} {company && `at ${company}`}
          </div>
        </div>
      </div>
    </div>
  );
}
