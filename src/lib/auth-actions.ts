"use server";

import { prisma } from "@/config/db";
import bcrypt from "bcrypt";
import { signIn, signOut } from "@/auth";
import { registerSchema, loginSchema } from "@/lib/validators";
import { z } from "zod";

export async function register(formData: FormData) {
  try {
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      password: formData.get("password") as string,
    };

    registerSchema.parse(data);

    const existingUser = await prisma.user.findUnique({
      where: { email: data.email.toLowerCase() },
    });

    if (existingUser) {
      return { error: "An account with this email already exists." };
    }

    const hashedPassword = await bcrypt.hash(data.password, 12);
    const memberRole = await prisma.role.findUnique({
      where: { name: "MEMBER" },
    });

    if (!memberRole) {
      return { error: "System configuration error. Please contact support." };
    }

    const user = await prisma.user.create({
      data: {
        email: data.email.toLowerCase(),
        name: data.name,
        password: hashedPassword,
        roleId: memberRole.id,
      },
      include: { role: true },
    });

    await signIn("credentials", {
      email: user.email,
      password: data.password,
      redirect: false,
    });

    return { success: true };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: error.errors[0]?.message || "Invalid input." };
    }
    return { error: "Something went wrong. Please try again." };
  }
}

export async function login(formData: FormData) {
  try {
    const data = {
      email: formData.get("email") as string,
      password: formData.get("password") as string,
    };

    loginSchema.parse(data);

    const result = await signIn("credentials", {
      email: data.email.toLowerCase(),
      password: data.password,
      redirect: false,
    });

    if (result?.error) {
      return { error: "Invalid email or password." };
    }

    return { success: true };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: error.errors[0]?.message || "Invalid input." };
    }
    return { error: "Something went wrong. Please try again." };
  }
}

export async function logout() {
  await signOut({ redirectTo: "/" });
}
