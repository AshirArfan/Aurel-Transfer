"use client";
import React from "react";
import { useBooking } from "./BookingContext";
import { Car, Clock, Plane, Route as RouteIcon } from "lucide-react";
// eslint-disable-next-line jsx-a11y/aria-proptypes
import { cn } from "@/lib/utils";

interface ServiceOption {
  key: "point_to_point" | "airport" | "hourly" | "city_to_city";
  title: string;
  description: string;
  icon: React.ReactNode;
}

const OPTIONS: ServiceOption[] = [
  {
    key: "point_to_point",
    title: "Point to Point",
    description:
      "Direct transfers between any two addresses with upfront pricing.",
    icon: <RouteIcon className="w-6 h-6" />,
  },
  {
    key: "airport",
    title: "Airport Transfer",
    description:
      "Flight tracking, included wait time, seamless arrival/departure.",
    icon: <Plane className="w-6 h-6" />,
  },
  {
    key: "hourly",
    title: "Hourly / Day Hire",
    description:
      "Flexible on-demand chauffeur at your disposal by the hour or day.",
    icon: <Clock className="w-6 h-6" />,
  },
  {
    key: "city_to_city",
    title: "City to City",
    description:
      "Long distance comfort between major cities with premium service.",
    icon: <Car className="w-6 h-6" />,
  },
];

export function StepServiceType() {
  const { serviceType, setServiceType } = useBooking();

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="h2 text-white">Choose Your Service</h2>
        <p className="text-brand-light-gray max-w-2xl">
          Select the type of ride you need. Continue after choosing one option.
        </p>
      </div>
      <div
        role="radiogroup"
        aria-label="Service type"
        className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
      >
        {OPTIONS.map((o) => {
          const active = serviceType === o.key;
          return (
            <button
              key={o.key}
              type="button"
              onClick={() => setServiceType(o.key as any)}
              className={cn(
                "text-left group relative p-6 rounded-xl border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue",
                "bg-brand-charcoal border-brand-medium-gray/30 hover:border-electric-blue/60 hover:shadow-lg hover:shadow-electric-blue/10",
                active &&
                  "border-electric-blue shadow-electric-blue/30 ring-1 ring-electric-blue"
              )}
            >
              <div
                className={cn(
                  "w-12 h-12 mb-4 flex items-center justify-center rounded-lg bg-brand-gray text-electric-blue group-hover:scale-105 transition-transform",
                  active &&
                    "bg-gradient-to-br from-electric-blue to-cyan-blue text-white"
                )}
              >
                {o.icon}
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold tracking-tight">
                  {o.title}
                </h3>
                <p className="text-sm text-brand-light-gray leading-relaxed">
                  {o.description}
                </p>
              </div>
              {active && (
                <span className="absolute top-4 right-4 text-electric-blue text-xs font-semibold">
                  Selected
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
