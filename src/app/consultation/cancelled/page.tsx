import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function ConsultationCancelledPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <Card className="p-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Booking Cancelled</h1>
        <p className="text-muted-foreground mb-6">
          Your consultation booking has been cancelled. You can book again anytime.
        </p>
        <Link href="/consultation">
          <Button>Book Again</Button>
        </Link>
      </Card>
    </div>
  );
}
