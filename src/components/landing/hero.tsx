"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";

interface HeroProps {
  className?: string;
}

export function Hero({ className }: HeroProps) {
  return (
    <section className={cn("relative overflow-hidden", className)}>
      <div className="absolute inset-0 -z-10">
        <div className="from-primary/20 via-background to-background absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,var(--background)_100%)]" />
      </div>

      <div className="container mx-auto px-4 pt-20 pb-16 sm:px-6 sm:pt-24 sm:pb-20 lg:px-8 lg:pt-32 lg:pb-28">
        <div className="mx-auto max-w-4xl text-center">
          <div className="border-border bg-muted/50 mb-8 inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-medium">
            <span className="relative mr-2 flex h-2 w-2 rounded-full bg-green-500">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
            </span>
            Now in Public Beta
          </div>

          <h1 className="mb-6 text-4xl leading-[1.1] font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Analytics that{" "}
            <span className="from-primary to-primary/60 bg-gradient-to-r bg-clip-text text-transparent">
              scale
            </span>{" "}
            with your business
          </h1>

          <p className="text-muted-foreground mx-auto mb-10 max-w-2xl text-lg leading-relaxed sm:text-xl">
            Transform raw data into actionable insights. AnalyticsHub gives you the power of
            enterprise-grade analytics without the complexity.
          </p>

          <div className="mb-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/products">
              <Button size="lg" className="group min-w-[180px]">
                Explore Templates
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="#preview">
              <Button variant="outline" size="lg" className="group min-w-[180px]">
                <Play className="mr-2 h-4 w-4" />
                View Demo
              </Button>
            </Link>
          </div>

          <div className="relative mx-auto max-w-5xl">
            <div className="border-border relative overflow-hidden rounded-2xl border shadow-2xl">
              <div className="from-muted to-muted/50 flex aspect-video items-center justify-center bg-gradient-to-br">
                <div className="text-center">
                  <div className="bg-primary/10 text-primary mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full">
                    <Play className="h-8 w-8" />
                  </div>
                  <p className="text-sm font-medium">Interactive Dashboard Preview</p>
                  <p className="text-muted-foreground mt-1 text-xs">Click to explore</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
