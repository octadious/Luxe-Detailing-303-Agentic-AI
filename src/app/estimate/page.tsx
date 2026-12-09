import type { Metadata } from "next";
import { EstimateConfigurator } from "@/components/estimate/estimate-configurator";
import { Container } from "@/components/layout/container";

export const metadata: Metadata = {
  title: "Get Your Instant Estimate",
};

export default function EstimatePage() {
  return (
    <Container className="flex flex-col gap-10 py-16 md:py-20">
      <div className="flex flex-col gap-3">
        <span className="text-small font-medium uppercase tracking-[0.2em] text-accent">
          Get Your Instant Estimate
        </span>
        <h1 className="text-h1 font-semibold text-foreground">Build Your Estimate</h1>
        <p className="max-w-2xl text-body text-muted">
          Tell us about your vehicle and the service you&apos;re interested in. We&apos;ll follow up
          with a personalized estimate — no account or payment required.
        </p>
      </div>
      <EstimateConfigurator />
    </Container>
  );
}
