import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { BRAND } from "@/constants";

export const metadata = {
  title: "About",
  description: `Learn about ${BRAND.name} and our mission to democratize analytics.`,
};

export default function AboutPage() {
  return (
    <Section>
      <Container className="max-w-3xl">
        <h1 className="mb-6 text-4xl font-bold sm:text-5xl">About {BRAND.name}</h1>
        <div className="prose prose-lg dark:prose-invert text-muted-foreground max-w-none space-y-6">
          <p>
            {BRAND.name} was founded with a simple mission: make powerful analytics accessible to
            every team, regardless of size or technical expertise.
          </p>
          <p>
            We believe that data-driven decisions should be the norm, not the exception. That&apos;s
            why we&apos;ve built a platform that combines the power of enterprise-grade analytics
            with the simplicity of modern SaaS.
          </p>
          <h2 className="text-foreground text-2xl font-semibold">Our Values</h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Simplicity First</strong> - Complex problems deserve simple solutions.
            </li>
            <li>
              <strong>Performance Obsessed</strong> - Every millisecond matters.
            </li>
            <li>
              <strong>Security by Design</strong> - Your data&apos;s safety is non-negotiable.
            </li>
            <li>
              <strong>Developer Experience</strong> - Tools that developers love to use.
            </li>
          </ul>
        </div>
      </Container>
    </Section>
  );
}
