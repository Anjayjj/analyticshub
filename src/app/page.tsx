import { Metadata } from "next";
import { Hero } from "@/components/landing/hero";
import { SectionTitle } from "@/components/landing/section-title";
import { FeatureCard } from "@/components/landing/feature-card";
import { CategoryCard } from "@/components/landing/category-card";
import { ProductCarousel } from "@/components/landing/product-carousel";
import { FAQAccordion } from "@/components/landing/faq-accordion";
import { TestimonialCard } from "@/components/landing/testimonial-card";
import { CTASection } from "@/components/landing/cta-section";
import { NewsletterSection } from "@/components/landing/newsletter-section";
import { Button } from "@/components/ui/button";
import { getProducts } from "@/services/products";
import { PRODUCT_STATUS, PRODUCT_VISIBILITY } from "@/constants/products";
import { BarChart3, RefreshCw, Workflow, Sparkles, Eye, Users, Zap, Shield } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "AnalyticsHub - Premium Analytics Templates & Tools",
  description:
    "Transform your data into actionable insights with AnalyticsHub. Premium Excel templates, dashboards, and analytics tools for modern businesses.",
  keywords: [
    "analytics",
    "dashboard",
    "excel templates",
    "business intelligence",
    "data visualization",
    "power query",
    "vba",
    "reporting",
    "saas",
    "analyticshub",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://analyticshub.io",
    siteName: "AnalyticsHub",
    title: "AnalyticsHub - Premium Analytics Templates & Tools",
    description:
      "Transform your data into actionable insights with AnalyticsHub. Premium Excel templates, dashboards, and analytics tools.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AnalyticsHub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AnalyticsHub - Premium Analytics Templates & Tools",
    description: "Transform your data into actionable insights with AnalyticsHub.",
    images: ["/og-image.png"],
  },
};

export default function HomePage() {
  const featuredProductsPromise = getProducts({
    page: 1,
    limit: 8,
    status: PRODUCT_STATUS.PUBLISHED,
    visibility: PRODUCT_VISIBILITY.PUBLIC,
    sort: "popular",
  });

  const features = [
    {
      icon: BarChart3,
      title: "Dashboard Premium",
      description:
        "Professional-grade dashboards with real-time data visualization and interactive charts.",
    },
    {
      icon: RefreshCw,
      title: "Auto Update",
      description: "Automatic data refresh with scheduled updates and change tracking.",
    },
    {
      icon: Workflow,
      title: "Power Query Ready",
      description: "Built with Power Query for seamless ETL and data transformation.",
    },
    {
      icon: Sparkles,
      title: "AI Prompt Sheet",
      description: "AI-powered insights and prompts to accelerate your analysis.",
    },
    {
      icon: Eye,
      title: "Live Preview",
      description: "Interactive preview before purchase. See exactly what you get.",
    },
    {
      icon: Users,
      title: "Expert Consulting",
      description: "Access to expert consultants for implementation and customization.",
    },
    {
      icon: Zap,
      title: "Automation",
      description: "VBA macros and automated workflows to save hours of manual work.",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "SOC 2 compliant with enterprise-grade security and audit logging.",
    },
  ];

  const categories = [
    { name: "Finance", slug: "finance", icon: "💰" },
    { name: "Marketing", slug: "marketing", icon: "📈" },
    { name: "Sales", slug: "sales", icon: "💼" },
    { name: "Inventory", slug: "inventory", icon: "📦" },
    { name: "HR", slug: "hr", icon: "👥" },
    { name: "Education", slug: "education", icon: "📚" },
    { name: "Government", slug: "government", icon: "🏛️" },
    { name: "Restaurant", slug: "restaurant", icon: "🍽️" },
    { name: "Property", slug: "real-estate", icon: "🏢" },
    { name: "Construction", slug: "construction", icon: "🏗️" },
  ];

  const steps = [
    {
      number: "1",
      title: "Pilih Dashboard",
      description: "Browse our curated collection of premium templates",
    },
    {
      number: "2",
      title: "Preview",
      description: "Interactive preview to see exactly what you get",
    },
    { number: "3", title: "Beli", description: "Secure checkout with instant access" },
    { number: "4", title: "Download", description: "Download immediately after purchase" },
    { number: "5", title: "Hubungkan Data", description: "Connect your data sources in minutes" },
    {
      number: "6",
      title: "Dapatkan Insight",
      description: "Start making data-driven decisions today",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "CFO",
      company: "TechCorp",
      content:
        "AnalyticsHub transformed how we analyze financial data. The templates are incredibly well-designed and saved us hundreds of hours.",
      rating: 5,
    },
    {
      name: "Michael Rodriguez",
      role: "Marketing Director",
      company: "GrowthLab",
      content:
        "The marketing dashboard alone is worth every penny. Our reporting time went from days to hours.",
      rating: 5,
    },
    {
      name: "Emily Watson",
      role: "Operations Manager",
      company: "ScaleUp Inc",
      content:
        "Finally, analytics tools that don't require a PhD to use. The Power Query integration is seamless.",
      rating: 5,
    },
  ];

  const faqs = [
    {
      id: "1",
      question: "What Excel version do I need?",
      answer:
        "Most of our templates are compatible with Excel 2016 and later. Premium templates may require Excel 2019 or Office 365 for full functionality.",
    },
    {
      id: "2",
      question: "Can I use these templates for commercial purposes?",
      answer:
        "Yes, with a commercial license. Personal licenses are for non-commercial use only. Check each product's license details for specifics.",
    },
    {
      id: "3",
      question: "Do you offer refunds?",
      answer:
        "We offer a 30-day money-back guarantee if you're not satisfied with the product quality or if it doesn't meet your needs.",
    },
    {
      id: "4",
      question: "How do I receive updates?",
      answer:
        "You'll receive email notifications when updates are available. You can download the latest version from your account dashboard.",
    },
    {
      id: "5",
      question: "Is my data secure?",
      answer:
        "Yes, we use industry-standard encryption and security practices. Your data is never shared with third parties.",
    },
    {
      id: "6",
      question: "Can I customize the templates?",
      answer:
        "Absolutely. All templates are fully customizable. You can modify formulas, charts, layouts, and add your own branding.",
    },
    {
      id: "7",
      question: "Do you offer bulk discounts?",
      answer:
        "Yes, we offer team and enterprise licenses for organizations. Contact our sales team for custom pricing.",
    },
    {
      id: "8",
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards, PayPal, and bank transfers for enterprise customers.",
    },
    {
      id: "9",
      question: "How long do I have access to a product?",
      answer:
        "Lifetime access for one-time purchases. Subscription-based products remain accessible as long as your subscription is active.",
    },
    {
      id: "10",
      question: "Do you provide support?",
      answer:
        "Yes, we provide email support for all customers. Premium and enterprise customers get priority support with faster response times.",
    },
  ];

  return (
    <>
      <Hero />

      {/* Trusted By */}
      <section className="border-border bg-muted/20 border-y">
        <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <p className="text-muted-foreground mb-6 text-center text-sm font-medium">
            TRUSTED BY TEAMS AT
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-40">
            {["Microsoft", "Google", "Amazon", "Meta", "Apple", "Netflix"].map((company) => (
              <span key={company} className="text-xl font-bold tracking-tight">
                {company}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 sm:py-24 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Everything you need to succeed"
            subtitle="Powerful features designed to help you analyze data faster and make better decisions."
            centered
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-muted/30 py-20 sm:py-24 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Browse by category"
            subtitle="Find the perfect template for your industry and use case."
            centered
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {categories.map((category) => (
              <CategoryCard key={category.slug} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 sm:py-24 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ProductCarouselPromise productsPromise={featuredProductsPromise} />
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-muted/30 py-20 sm:py-24 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="How it works"
            subtitle="Get started in minutes with our simple 6-step process."
            centered
          />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.number} className="relative">
                <div className="flex items-start gap-4">
                  <div className="bg-primary text-primary-foreground flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold">
                    {step.number}
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold">{step.title}</h3>
                    <p className="text-muted-foreground text-sm">{step.description}</p>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className="bg-border absolute top-10 left-5 -z-10 hidden h-full w-px lg:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 sm:py-24 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Why choose AnalyticsHub"
            subtitle="See how we compare to traditional spreadsheet solutions."
            centered
          />
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-8 md:grid-cols-2">
              <div className="border-border bg-card rounded-2xl border p-8 opacity-60">
                <h3 className="text-muted-foreground mb-4 text-xl font-semibold">
                  Spreadsheet Biasa
                </h3>
                <ul className="space-y-3">
                  {[
                    "Manual data entry and updates",
                    "Limited visualization options",
                    "No version control",
                    "Prone to human error",
                    "Time-consuming maintenance",
                  ].map((item) => (
                    <li
                      key={item}
                      className="text-muted-foreground flex items-center gap-2 text-sm"
                    >
                      <span className="bg-muted-foreground h-1.5 w-1.5 rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-primary bg-card rounded-2xl border-2 p-8 shadow-lg">
                <h3 className="text-primary mb-4 text-xl font-semibold">AnalyticsHub</h3>
                <ul className="space-y-3">
                  {[
                    "Automated data refresh",
                    "Interactive dashboards",
                    "Version history included",
                    "Error-proof calculations",
                    "Instant deployment",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm">
                      <span className="bg-primary text-primary-foreground flex h-4 w-4 items-center justify-center rounded-full">
                        <svg
                          className="h-3 w-3"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Preview Teaser */}
      <section id="preview" className="py-20 sm:py-24 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-4xl text-center">
            <SectionTitle
              title="See it in action"
              subtitle="Experience the power of AnalyticsHub with an interactive preview."
              centered
            />
          </div>
          <div className="border-border relative overflow-hidden rounded-2xl border shadow-2xl">
            <div className="from-muted to-muted/50 flex aspect-video items-center justify-center bg-gradient-to-br">
              <div className="text-center">
                <div className="bg-primary/10 text-primary mb-6 inline-flex h-20 w-20 cursor-pointer items-center justify-center rounded-full transition-transform hover:scale-110">
                  <svg className="h-10 w-10" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <p className="mb-2 text-lg font-medium">Interactive Demo</p>
                <p className="text-muted-foreground text-sm">
                  See how AnalyticsHub transforms your data
                </p>
              </div>
            </div>
          </div>
          <div className="mt-8 text-center">
            <Button size="lg">Try Interactive Demo</Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-muted/30 py-20 sm:py-24 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Loved by professionals"
            subtitle="See what our customers have to say about AnalyticsHub."
            centered
          />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-24 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <SectionTitle
              title="Frequently asked questions"
              subtitle="Everything you need to know about AnalyticsHub."
              centered
            />
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Ready to transform your data?"
        subtitle="Join thousands of professionals who use AnalyticsHub to make better decisions."
        primaryCTA={{ label: "Start Now", href: "/register" }}
        secondaryCTA={{ label: "Explore Dashboard", href: "/products" }}
      />

      {/* Newsletter */}
      <NewsletterSection />
    </>
  );
}

async function ProductCarouselPromise({
  productsPromise,
}: {
  productsPromise: ReturnType<typeof getProducts>;
}) {
  const { products } = await productsPromise;
  return (
    <ProductCarousel
      products={products}
      title="Featured Templates"
      subtitle="Hand-picked templates for maximum impact."
    />
  );
}
