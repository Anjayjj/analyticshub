import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { ConsultationService } from "@/features/consultation/services/consultation-service";
import { ConsultationType } from "@prisma/client";

export default async function ConsultationPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const consultationTypes = await ConsultationService.getConsultationTypes();

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold">Book a Consultation</h1>
        <p className="text-muted-foreground mt-2">
          Schedule a free 15-minute data audit or choose a paid consultation.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {consultationTypes.map((type: ConsultationType) => (
          <div
            key={type.id}
            className="border-border bg-card rounded-xl border p-6 hover:shadow-md transition-shadow"
          >
            <h3 className="text-lg font-semibold">{type.name}</h3>
            <p className="text-muted-foreground text-sm mt-1">{type.description}</p>
            <p className="text-muted-foreground text-sm mt-2">{type.duration} minutes</p>
            <a
              href={`/consultation/book?type=${type.id}`}
              className="bg-primary text-primary-foreground hover:bg-primary/80 mt-4 inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors"
            >
              Book Now
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
