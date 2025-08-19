"use client";
import { useBooking } from "./BookingContext";

const steps = [
  { id: 1, label: "Service" },
  { id: 2, label: "Route & Time" },
  { id: 3, label: "Vehicle" },
  { id: 4, label: "Extras" },
  { id: 5, label: "Passengers" },
  { id: 6, label: "Payment" },
];

export function StepIndicator() {
  const { step } = useBooking();
  return (
    <ol className="flex flex-wrap gap-4 mb-10" aria-label="Booking progress">
      {steps.map((s) => {
        const state =
          s.id === step ? "current" : s.id < step ? "complete" : "upcoming";
        return (
          <li key={s.id} className="flex items-center gap-2 text-sm">
            <span
              className={
                "w-8 h-8 flex items-center justify-center rounded-full text-xs font-semibold transition-colors " +
                (state === "current"
                  ? "bg-electric-blue text-white"
                  : state === "complete"
                  ? "bg-brand-gray text-electric-blue"
                  : "bg-brand-charcoal border border-brand-medium-gray/40 text-brand-light-gray")
              }
              aria-current={state === "current" ? "step" : undefined}
            >
              {s.id}
            </span>
            <span className="hidden sm:inline-block text-brand-light-gray tracking-wide">
              {s.label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
