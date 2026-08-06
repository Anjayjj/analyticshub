import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

export function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <Section className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
      <Container className="max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
          {subtitle && <p className="text-muted-foreground mt-2">{subtitle}</p>}
        </div>
        {children}
      </Container>
    </Section>
  );
}
