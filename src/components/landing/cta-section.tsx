import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface CTASectionProps {
  title: string;
  subtitle?: string;
  primaryCTA?: {
    label: string;
    href: string;
  };
  secondaryCTA?: {
    label: string;
    href: string;
  };
  className?: string;
}

export function CTASection({
  title,
  subtitle,
  primaryCTA,
  secondaryCTA,
  className,
}: CTASectionProps) {
  return (
    <section className={cn("relative overflow-hidden", className)}>
      <div className="from-primary/10 via-background to-background absolute inset-0 bg-gradient-to-br" />
      <div className="relative container mx-auto px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          {subtitle && (
            <p className="text-muted-foreground mx-auto mb-8 max-w-xl text-lg">{subtitle}</p>
          )}
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            {primaryCTA && (
              <Link href={primaryCTA.href}>
                <Button size="lg" className="min-w-[160px]">
                  {primaryCTA.label}
                </Button>
              </Link>
            )}
            {secondaryCTA && (
              <Link href={secondaryCTA.href}>
                <Button variant="outline" size="lg" className="min-w-[160px]">
                  {secondaryCTA.label}
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
