import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function ConsultationSuccessPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <Card className="p-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Consultation Booked!</h1>
        <p className="text-muted-foreground mb-6">
          Your consultation has been scheduled. You&apos;ll receive a confirmation email with the meeting details.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/dashboard">
            <Button>Go to Dashboard</Button>
          </Link>
          <Link href="/consultation">
            <Button variant="outline">Book Another</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
