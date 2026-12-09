"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { vehicleTypes } from "@/config/estimate";
import { services } from "@/config/services";
import { cn } from "@/lib/utils";
import { OptionCard } from "./option-card";
import { RevealStage } from "./reveal-stage";

const steps = [
  { id: "vehicle", label: "Vehicle" },
  { id: "service", label: "Service" },
  { id: "estimate", label: "Estimate" },
] as const;

export function EstimateConfigurator() {
  const [step, setStep] = useState(0);
  const [vehicleSlug, setVehicleSlug] = useState(vehicleTypes[0].slug);
  const [serviceSlug, setServiceSlug] = useState(services[0].slug);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const selectedVehicle = vehicleTypes.find((v) => v.slug === vehicleSlug) ?? vehicleTypes[0];
  const selectedService = services.find((s) => s.slug === serviceSlug) ?? services[0];

  function goToStep(index: number, focusTab = false) {
    const next = Math.max(0, Math.min(steps.length - 1, index));
    setStep(next);
    if (focusTab) {
      tabRefs.current[next]?.focus();
    }
  }

  function handleTabKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goToStep(step + 1 === steps.length ? 0 : step + 1, true);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToStep(step === 0 ? steps.length - 1 : step - 1, true);
    }
  }

  const estimateHref = `/contact?vehicle=${encodeURIComponent(selectedVehicle.slug)}&service=${encodeURIComponent(
    selectedService.slug,
  )}`;

  return (
    <div className="flex flex-col gap-10">
      <div
        role="tablist"
        aria-label="Estimate steps"
        onKeyDown={handleTabKeyDown}
        className="flex gap-2 rounded-md border border-border bg-surface p-1"
      >
        {steps.map((s, index) => (
          <button
            key={s.id}
            ref={(el) => {
              tabRefs.current[index] = el;
            }}
            role="tab"
            id={`estimate-tab-${s.id}`}
            aria-selected={step === index}
            aria-controls={`estimate-panel-${s.id}`}
            tabIndex={step === index ? 0 : -1}
            onClick={() => goToStep(index)}
            className={cn(
              "min-h-11 flex-1 rounded-sm px-4 text-small font-medium transition-colors duration-150 ease-standard",
              step === index ? "bg-accent text-accent-foreground" : "text-muted hover:text-foreground",
            )}
          >
            {index + 1}. {s.label}
          </button>
        ))}
      </div>

      {step === 0 ? (
        <div
          id="estimate-panel-vehicle"
          role="tabpanel"
          aria-labelledby="estimate-tab-vehicle"
          tabIndex={0}
          className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12"
        >
          <RevealStage
            content={{ key: selectedVehicle.slug, label: selectedVehicle.label, sublabel: selectedVehicle.hint }}
            className="aspect-video"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {vehicleTypes.map((v) => (
              <OptionCard
                key={v.slug}
                label={v.label}
                sublabel={v.hint}
                selected={v.slug === vehicleSlug}
                onSelect={() => setVehicleSlug(v.slug)}
              />
            ))}
          </div>
        </div>
      ) : null}

      {step === 1 ? (
        <div
          id="estimate-panel-service"
          role="tabpanel"
          aria-labelledby="estimate-tab-service"
          tabIndex={0}
          className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12"
        >
          <RevealStage
            content={{ key: selectedService.slug, label: selectedService.name, sublabel: "Selected Service" }}
            className="aspect-video"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {services.map((s) => (
              <OptionCard
                key={s.slug}
                label={s.name}
                sublabel={s.description}
                selected={s.slug === serviceSlug}
                onSelect={() => setServiceSlug(s.slug)}
              />
            ))}
          </div>
        </div>
      ) : null}

      {step === 2 ? (
        <div
          id="estimate-panel-estimate"
          role="tabpanel"
          aria-labelledby="estimate-tab-estimate"
          tabIndex={0}
          className="flex flex-col gap-6"
        >
          <div className="grid gap-4 rounded-md border border-border bg-surface p-6 sm:grid-cols-2">
            <div className="flex flex-col gap-1">
              <span className="text-small uppercase tracking-[0.15em] text-muted">Vehicle</span>
              <span className="text-body font-medium text-foreground">{selectedVehicle.label}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-small uppercase tracking-[0.15em] text-muted">Service</span>
              <span className="text-body font-medium text-foreground">{selectedService.name}</span>
            </div>
          </div>
          <p className="max-w-xl text-body text-muted">
            Your estimate depends on your vehicle&apos;s size, condition, and the service selected
            above. Submit your selections and we&apos;ll follow up with a personalized estimate.
          </p>
          <div>
            <Button href={estimateHref} variant="primary">
              Request This Estimate
            </Button>
          </div>
        </div>
      ) : null}

      <div className="flex justify-between gap-4">
        <Button variant="secondary" onClick={() => goToStep(step - 1)} disabled={step === 0}>
          Back
        </Button>
        {step < steps.length - 1 ? (
          <Button variant="primary" onClick={() => goToStep(step + 1)}>
            Next
          </Button>
        ) : null}
      </div>
    </div>
  );
}
