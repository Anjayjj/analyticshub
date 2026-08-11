import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";
import { requireAdmin } from "@/features/admin/utils/authorization";
import { SectionHeader } from "@/components/dashboard/section-header";
import { Card } from "@/components/ui/card";
import { Users, Calendar, TrendingUp, DollarSign, Target } from "lucide-react";

export default async function CRMDashboardPage() {
  const result = await requireAdmin();

  if (!result.authorized) {
    redirect(ROUTES.LOGIN);
  }

  return (
    <div className="space-y-6">
      <SectionHeader title="CRM Dashboard" description="Overview of your sales pipeline and leads." />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Total Leads</p>
              <p className="text-2xl font-bold">-</p>
            </div>
            <Users className="text-muted-foreground h-8 w-8" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">New Leads</p>
              <p className="text-2xl font-bold">-</p>
            </div>
            <Users className="text-muted-foreground h-8 w-8" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Consultations</p>
              <p className="text-2xl font-bold">-</p>
            </div>
            <Calendar className="text-muted-foreground h-8 w-8" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Conversion Rate</p>
              <p className="text-2xl font-bold">-</p>
            </div>
            <TrendingUp className="text-muted-foreground h-8 w-8" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Qualified Leads</p>
              <p className="text-2xl font-bold">-</p>
            </div>
            <Target className="text-muted-foreground h-8 w-8" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Hot Leads</p>
              <p className="text-2xl font-bold">-</p>
            </div>
            <TrendingUp className="text-muted-foreground h-8 w-8" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Won Deals</p>
              <p className="text-2xl font-bold">-</p>
            </div>
            <DollarSign className="text-muted-foreground h-8 w-8" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Pipeline Value</p>
              <p className="text-2xl font-bold">-</p>
            </div>
            <DollarSign className="text-muted-foreground h-8 w-8" />
          </div>
        </Card>
      </div>
    </div>
  );
}
