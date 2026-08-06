"use client";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { contactSchema } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { z } from "zod";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrors({});

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      subject: formData.get("subject") as string,
      message: formData.get("message") as string,
    };

    try {
      contactSchema.parse(data);
      // TODO: Implement contact form submission
      setStatus("success");
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            fieldErrors[err.path[0] as string] = err.message;
          }
        });
        setErrors(fieldErrors);
      }
      setStatus("error");
    }
  }

  return (
    <Section>
      <Container className="max-w-2xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold sm:text-5xl">Contact Us</h1>
          <p className="text-muted-foreground text-lg">
            Have a question or feedback? We&apos;d love to hear from you.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium">
              Name
            </label>
            <Input id="name" name="name" placeholder="Your name" aria-invalid={!!errors.name} />
            {errors.name && <p className="text-destructive mt-1 text-sm">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium">
              Email
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              aria-invalid={!!errors.email}
            />
            {errors.email && <p className="text-destructive mt-1 text-sm">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="subject" className="mb-2 block text-sm font-medium">
              Subject
            </label>
            <Input
              id="subject"
              name="subject"
              placeholder="How can we help?"
              aria-invalid={!!errors.subject}
            />
            {errors.subject && <p className="text-destructive mt-1 text-sm">{errors.subject}</p>}
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-medium">
              Message
            </label>
            <Textarea
              id="message"
              name="message"
              placeholder="Tell us more..."
              rows={6}
              aria-invalid={!!errors.message}
            />
            {errors.message && <p className="text-destructive mt-1 text-sm">{errors.message}</p>}
          </div>
          {status === "success" && (
            <p className="text-sm text-green-600 dark:text-green-400">
              Thank you! Your message has been sent.
            </p>
          )}
          {status === "error" && (
            <p className="text-destructive text-sm">Something went wrong. Please try again.</p>
          )}
          <Button type="submit" className="w-full" disabled={status === "loading"}>
            {status === "loading" ? "Sending..." : "Send Message"}
          </Button>
        </form>
      </Container>
    </Section>
  );
}
