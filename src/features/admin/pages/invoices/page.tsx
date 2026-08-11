import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";
import { requireAdmin } from "@/features/admin/utils/authorization";
import { SectionHeader } from "@/components/dashboard/section-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FileText, Search } from "lucide-react";
import Link from "next/link";

export default async function AdminInvoicesPage({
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

  const query = new URLSearchParams();
  if (params.status) query.set("status", params.status);
  if (params.search) query.set("search", params.search);
  query.set("page", String(page));
  query.set("limit", "20");

  const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/admin/invoices?${query.toString()}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    return <div>Failed to load invoices</div>;
  }

  const data = await response.json();
  const { invoices, total, totalPages } = data;

  return (
    <div className="space-y-6">
      <SectionHeader title="Invoices" description="Manage customer invoices." />

      <Card className="p-4">
        <form method="GET" className="flex flex-wrap items-end gap-4">
          <div className="space-y-1">
            <label htmlFor="search" className="text-sm font-medium">Search</label>
            <div className="relative">
              <Search className="text-muted-foreground absolute top-2.5 left-2.5 h-4 w-4" />
              <Input
                id="search"
                name="search"
                placeholder="Invoice number, email, name..."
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
              <option value="DRAFT">Draft</option>
              <option value="ISSUED">Issued</option>
              <option value="PAID">Paid</option>
              <option value="VOID">Void</option>
              <option value="REFUNDED">Refunded</option>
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

      {invoices.length === 0 ? (
        <Card className="p-12 text-center">
          <FileText className="text-muted-foreground mx-auto mb-4 h-12 w-12" />
          <p className="text-muted-foreground text-sm">No invoices found.</p>
        </Card>
      ) : (
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">Invoice Number</th>
                  <th className="px-4 py-3 text-left font-medium">Customer</th>
                  <th className="px-4 py-3 text-left font-medium">Order</th>
                  <th className="px-4 py-3 text-left font-medium">Total</th>
                  <th className="px-4 py-3 text-left font-medium">Status</th>
                  <th className="px-4 py-3 text-left font-medium">Issued</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {invoices.map((invoice: any) => (
                  <tr key={invoice.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3">
                      <span className="font-mono text-sm font-medium">{invoice.invoiceNumber}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div>
                        <p className="font-medium">{invoice.billingName}</p>
                        <p className="text-xs text-muted-foreground">{invoice.billingEmail}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Link href={`/admin/orders/${invoice.orderId}`} className="hover:underline">
                        {invoice.order.orderNumber}
                      </Link>
                    </td>
                    <td className="px-4 py-3 font-medium">${Number(invoice.total).toFixed(2)}</td>
                    <td className="px-4 py-3">
                      <span className="text-xs font-medium bg-muted px-2 py-1 rounded-full">
                        {invoice.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {new Date(invoice.issuedAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link href={`/api/invoices/${invoice.id}/download`} target="_blank">
                          <Button variant="outline" size="sm">
                            <FileText className="mr-2 h-4 w-4" />
                            PDF
                          </Button>
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-border px-4 py-3">
              <p className="text-sm text-muted-foreground">
                Page {page} of {totalPages}
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                >
                  <Link href={`/admin/invoices?page=${page - 1}`}>Previous</Link>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= totalPages}
                >
                  <Link href={`/admin/invoices?page=${page + 1}`}>Next</Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
