"use client";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { registerSchema } from "@/lib/validators";
import { useState } from "react";
import { z } from "zod";
import Link from "next/link";

export default function RegisterPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrors({});

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      password: formData.get("password") as string,
    };

    try {
      registerSchema.parse(data);
      // TODO: Implement registration with Auth.js
      setStatus("error");
      setErrors({ form: "Registration will be implemented in Sprint 2" });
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
      setStatus("idle");
    }
  }

  return (
    <Section className="flex flex-1 items-center">
      <Container className="max-w-md">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-3xl font-bold">Create your account</h1>
          <p className="text-muted-foreground">Start your 14-day free trial today</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium">
              Full Name
            </label>
            <Input id="name" name="name" placeholder="John Doe" aria-invalid={!!errors.name} />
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
            <label htmlFor="password" className="mb-2 block text-sm font-medium">
              Password
            </label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              aria-invalid={!!errors.password}
            />
            {errors.password && <p className="text-destructive mt-1 text-sm">{errors.password}</p>}
          </div>
          {errors.form && <p className="text-destructive text-sm">{errors.form}</p>}
          <Button type="submit" className="w-full" disabled={status === "loading"}>
            {status === "loading" ? "Creating account..." : "Create Account"}
          </Button>
        </form>

        <p className="text-muted-foreground mt-6 text-center text-sm">
          Already have an account?{" "}
          <Link href="/login" className="text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </Container>
    </Section>
  );
}
