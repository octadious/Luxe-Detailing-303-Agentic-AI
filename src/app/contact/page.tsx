import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { services } from "@/config/services";
import { vehicleTypes } from "@/config/estimate";

export const metadata: Metadata = {
  title: "Get Your Estimate",
};

type ContactPageProps = {
  searchParams: Promise<{ vehicle?: string; service?: string }>;
};

/**
 * Minimal placeholder target for the "Get Your Instant Estimate" and
 * "Book a Detail" CTAs (docs/design-brief.md, "Decisions locked for
 * v1"). No form/booking logic yet — that's explicitly out of scope for
 * this phase. When arriving from /estimate, echoes back the visitor's
 * own selections (never fabricated data).
 */
export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const vehicle = vehicleTypes.find((v) => v.slug === params.vehicle);
  const service = services.find((s) => s.slug === params.service);

  return (
    <Container className="flex flex-col gap-4 py-16 md:py-24">
      <h1 className="text-h1 font-semibold text-foreground">Get Your Instant Estimate</h1>
      <p className="max-w-xl text-body text-muted">
        The online estimate request experience is currently being built. Thank you for your
        interest in Luxe Detailing 303 — please check back soon.
      </p>
      {vehicle || service ? (
        <div className="max-w-xl rounded-md border border-border bg-surface p-4 text-small text-muted">
          Your selections: {vehicle ? vehicle.label : "Vehicle not specified"}
          {" · "}
          {service ? service.name : "Service not specified"}
        </div>
      ) : null}
    </Container>
  );
}
