import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <Section className="relative overflow-hidden">
        <div className="from-primary/10 via-background to-background absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))]" />
        <Container className="flex flex-col items-center gap-8 pt-20 pb-32 text-center">
          <Badge variant="secondary" className="px-4 py-1.5 text-sm">
            Now in Public Beta
          </Badge>
          <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Analytics that{" "}
            <span className="from-primary to-primary/60 bg-gradient-to-r bg-clip-text text-transparent">
              scale
            </span>{" "}
            with your business
          </h1>
          <p className="text-muted-foreground max-w-2xl text-lg sm:text-xl">
            Transform raw data into actionable insights. AnalyticsHub gives you the power of
            enterprise-grade analytics without the complexity.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <Link href="/register">
              <Button size="lg" className="min-w-[160px]">
                Start Free Trial
              </Button>
            </Link>
            <Link href="/pricing">
              <Button variant="outline" size="lg" className="min-w-[160px]">
                View Pricing
              </Button>
            </Link>
          </div>
          <p className="text-muted-foreground text-sm">
            No credit card required. 14-day free trial.
          </p>
        </Container>
      </Section>

      <Section className="bg-muted/30">
        <Container>
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Built for the modern stack</h2>
            <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
              Everything you need to build, deploy, and scale analytics products.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Real-time Analytics",
                description:
                  "Stream data in real-time and visualize it instantly with sub-second latency.",
              },
              {
                title: "Enterprise Security",
                description:
                  "SOC 2 compliant infrastructure with row-level security and audit logging.",
              },
              {
                title: "Developer First",
                description:
                  "Comprehensive APIs, SDKs, and integrations for every major framework.",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="border-border bg-card hover:border-primary/50 rounded-xl border p-6 transition-colors"
              >
                <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="text-center">
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Ready to get started?</h2>
          <p className="text-muted-foreground mx-auto mb-8 max-w-xl text-lg">
            Join thousands of teams already using AnalyticsHub to power their analytics
            infrastructure.
          </p>
          <Link href="/register">
            <Button size="lg">Get Started for Free</Button>
          </Link>
        </Container>
      </Section>
    </>
  );
}
