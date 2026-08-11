import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";
import { requireAdmin } from "@/features/admin/utils/authorization";
import { SectionHeader } from "@/components/dashboard/section-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LeadScoreBadge } from "@/features/crm/components/lead-score-badge";
import { LeadStatusBadge } from "@/features/crm/components/lead-status-badge";
import { Plus, Search, Eye } from "lucide-react";
import Link from "next/link";

export default async function AdminLeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; status?: string; search?: string }>;
}) {
  const result = await requireAdmin();

  if (!result.authorized) {
    redirect(ROUTES.LOGIN);
  }

  const params = await searchParams;
  const page = Number(params.page) || 1;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <SectionHeader title="Leads" description="Manage your leads and contacts." />
        <Link href="/admin/crm/leads/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Lead
          </Button>
        </Link>
      </div>

      <Card className="p-4">
        <form method="GET" className="flex flex-wrap items-end gap-4">
          <div className="space-y-1">
            <label htmlFor="search" className="text-sm font-medium">Search</label>
            <div className="relative">
              <Search className="text-muted-foreground absolute top-2.5 left-2.5 h-4 w-4" />
              <Input
                id="search"
                name="search"
                placeholder="Name, email, company..."
                defaultValue={params.search || ""}
                className="pl-8"
              />
            </div>
          </div>
          <div className="space-y-1">
            <label htmlFor="status" className="text-sm font-medium">Status</label>
            <select
              id="status"
              name="status"
              defaultValue={params.status || ""}
              className="h-9 rounded-lg border border-input bg-background px-3 py-1 text-sm"
            >
              <option value="">All</option>
              <option value="NEW">New</option>
              <option value="CONTACTED">Contacted</option>
              <option value="QUALIFIED">Qualified</option>
              <option value="PROPOSAL">Proposal</option>
              <option value="NEGOTIATION">Negotiation</option>
              <option value="WON">Won</option>
              <option value="LOST">Lost</option>
              <option value="ARCHIVED">Archived</option>
            </select>
          </div>
          <button
            type="submit"
            className="h-9 rounded-lg bg-primary px-4 py-1 text-sm font-medium text-primary-foreground hover:bg-primary/80 transition-colors"
          >
            Search
          </button>
        </form>
      </Card>

      <Card className="p-12 text-center">
        <p className="text-muted-foreground">No leads found. Leads will appear here after form submissions.</p>
      </Card>
    </div>
  );
}
