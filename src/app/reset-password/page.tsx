"use client";

import { AuthCard } from "@/components/auth/auth-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useActionState } from "react";
import Link from "next/link";
import { resetPasswordSchema } from "@/lib/validators";

export default function ResetPasswordPage() {
  const [state, formAction, isPending] = useActionState(
    async (prevState: { error?: string } | null, formData: FormData) => {
      try {
        const data = {
          password: formData.get("password") as string,
          confirmPassword: formData.get("confirmPassword") as string,
        };
        resetPasswordSchema.parse(data);

        // TODO: Implement reset password with token validation
        return { error: "Password reset will be implemented in a future sprint." };
      } catch (error) {
        if (error instanceof Error) {
          return { error: error.message };
        }
        return { error: "Something went wrong." };
      }
    },
    null
  );

  return (
    <AuthCard>
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-bold">Reset your password</h1>
        <p className="text-muted-foreground mt-2 text-sm">Enter your new password below</p>
      </div>

      <form action={formAction} className="space-y-4">
        <div>
          <label htmlFor="password" className="mb-2 block text-sm font-medium">
            New Password
          </label>
          <Input
            id="password"
            name="password"
            type="password"
            placeholder="••••••••"
            required
            autoComplete="new-password"
          />
        </div>
        <div>
          <label htmlFor="confirmPassword" className="mb-2 block text-sm font-medium">
            Confirm New Password
          </label>
          <Input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            placeholder="••••••••"
            required
            autoComplete="new-password"
          />
        </div>

        {state?.error && <p className="text-destructive text-sm">{state.error}</p>}

        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? "Resetting..." : "Reset Password"}
        </Button>
      </form>

      <p className="text-muted-foreground mt-6 text-center text-sm">
        <Link href="/login" className="text-primary hover:underline">
          Back to login
        </Link>
      </p>
    </AuthCard>
  );
}
