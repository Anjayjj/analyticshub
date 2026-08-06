import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Pricing",
  description: "Simple, transparent pricing for every stage of growth.",
};

const plans = [
  {
    name: "Starter",
    price: "$49",
    period: "/month",
    description: "Perfect for small teams getting started with analytics.",
    features: [
      "Up to 10,000 events/month",
      "5 team members",
      "Basic dashboards",
      "Email support",
      "30-day data retention",
    ],
    cta: "Start Free Trial",
    href: "/register",
    popular: false,
  },
  {
    name: "Pro",
    price: "$149",
    period: "/month",
    description: "For growing teams that need more power and flexibility.",
    features: [
      "Up to 100,000 events/month",
      "25 team members",
      "Advanced dashboards",
      "Priority support",
      "90-day data retention",
      "Custom integrations",
      "API access",
    ],
    cta: "Start Free Trial",
    href: "/register",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For organizations with advanced security and compliance needs.",
    features: [
      "Unlimited events",
      "Unlimited team members",
      "Custom dashboards",
      "24/7 dedicated support",
      "Unlimited data retention",
      "SSO & SAML",
      "Custom SLA",
      "On-premise option",
    ],
    cta: "Contact Sales",
    href: "/contact",
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <Section>
      <Container>
        <div className="mb-16 text-center">
          <h1 className="mb-4 text-4xl font-bold sm:text-5xl">Simple, transparent pricing</h1>
          <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
            Start free and scale as you grow. No hidden fees, no surprises.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border p-8 ${
                plan.popular
                  ? "border-primary shadow-primary/10 scale-105 shadow-lg"
                  : "border-border"
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">Most Popular</Badge>
              )}
              <div className="mb-4">
                <h3 className="text-xl font-semibold">{plan.name}</h3>
                <p className="text-muted-foreground mt-1 text-sm">{plan.description}</p>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>
              <ul className="mb-8 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check className="text-primary mt-0.5 h-4 w-4 shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link href={plan.href} className="w-full">
                <Button className="w-full" variant={plan.popular ? "default" : "outline"}>
                  {plan.cta}
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
