import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";
import { ProfileCard } from "@/components/shared/profile-card";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect(ROUTES.LOGIN);
  }

  const user = session.user;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {user.name || "User"}!</p>
      </div>

      <ProfileCard
        user={{
          id: user.id!,
          name: user.name,
          email: user.email!,
          image: user.image,
          role: (user as { role?: { id: string; name: string; description: string | null } }).role,
          createdAt: new Date(),
          isActive: true,
        }}
      />
    </div>
  );
}
