import { Card } from "@/components/ui/card";
import { UserAvatar } from "@/components/shared/user-avatar";
import { RoleBadge } from "@/components/shared/role-badge";
import { Mail, Calendar, Shield } from "lucide-react";

interface ProfileCardProps {
  user: {
    id: string;
    name?: string | null;
    email: string;
    image?: string | null;
    role?: {
      name: string;
      description?: string | null;
    };
    createdAt?: Date;
    isActive?: boolean;
  };
}

export function ProfileCard({ user }: ProfileCardProps) {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date);
  };

  return (
    <Card className="p-6">
      <div className="flex items-start gap-4">
        <UserAvatar src={user.image} name={user.name} alt={user.name || user.email} size="lg" />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-lg font-semibold">{user.name || "Unnamed User"}</h3>
          <p className="text-muted-foreground truncate text-sm">{user.email}</p>
          {user.role && <RoleBadge role={user.role} className="mt-2" />}
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <div className="text-muted-foreground flex items-center gap-3 text-sm">
          <Mail className="h-4 w-4" />
          <span>{user.email}</span>
        </div>
        {user.createdAt && (
          <div className="text-muted-foreground flex items-center gap-3 text-sm">
            <Calendar className="h-4 w-4" />
            <span>Joined {formatDate(user.createdAt)}</span>
          </div>
        )}
        <div className="text-muted-foreground flex items-center gap-3 text-sm">
          <Shield className="h-4 w-4" />
          <span>{user.isActive !== false ? "Active" : "Inactive"} account</span>
        </div>
      </div>
    </Card>
  );
}
