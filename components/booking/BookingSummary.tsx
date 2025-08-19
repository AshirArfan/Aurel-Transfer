"use client";
import { useState } from "react";
import { useBooking } from "./BookingContext";

export function BookingSummary() {
  const {
    serviceType,
    pickup,
    dropoff,
    date,
    time,
    hours,
    passengers,
    luggage,
    vehicleOptions,
    selectedVehicleId,
    extras = [],
    passengerName,
    passengerEmail,
    passengerPhone,
  } = useBooking() as any;

  const vehicle = vehicleOptions?.find((v: any) => v.id === selectedVehicleId);
  const [showBreakdown, setShowBreakdown] = useState(false);

  return (
    <aside className="space-y-6">
      <div className="card-dark sticky top-8 space-y-6">
        <h3 className="text-lg font-semibold tracking-wide">Summary</h3>
        <dl className="text-xs space-y-3">
          <SummaryRow label="Service" value={formatService(serviceType)} />
          {pickup && <SummaryRow label="Pickup" value={pickup} />}
          {dropoff && <SummaryRow label="Dropoff" value={dropoff} />}
          {(date || time) && (
            <SummaryRow
              label="Schedule"
              value={[date, time].filter(Boolean).join(" ")}
            />
          )}
          {hours && <SummaryRow label="Hours" value={hours} />}
          {passengers != null && (
            <SummaryRow label="Passengers" value={passengers} />
          )}
          {luggage != null && <SummaryRow label="Luggage" value={luggage} />}
          {extras.length > 0 && (
            <SummaryRow
              label="Extras"
              value={extras.map((e: any) => formatExtra(e.code)).join(", ")}
            />
          )}
          {passengerName && (
            <SummaryRow label="Passenger" value={passengerName} />
          )}
          {passengerEmail && (
            <SummaryRow label="Email" value={passengerEmail} />
          )}
          {passengerPhone && (
            <SummaryRow label="Phone" value={passengerPhone} />
          )}
        </dl>
        {vehicle && (
          <div className="pt-2 border-t border-brand-medium-gray/20 space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-white">{vehicle.name}</p>
                <p className="text-[10px] text-brand-light-gray">
                  {vehicle.category}
                </p>
              </div>
              <div className="text-right">
                <p className="text-electric-blue font-semibold">
                  {(vehicle.totalPrice / 100).toFixed(2)} {vehicle.currency}
                </p>
                <button
                  type="button"
                  onClick={() => setShowBreakdown((b) => !b)}
                  className="text-[10px] text-electric-blue hover:underline"
                >
                  {showBreakdown ? "Hide" : "View"} breakdown
                </button>
              </div>
            </div>
            {showBreakdown && (
              <ul className="space-y-1 text-[11px] text-brand-light-gray">
                {vehicle.priceBreakdown.map((c: any) => (
                  <li key={c.code} className="flex justify-between">
                    <span>{c.label}</span>
                    <span>{(c.amount / 100).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
            )}
            <p className="text-[10px] text-brand-medium-gray">
              Prices subject to change until payment.
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}

function SummaryRow({ label, value }: { label: string; value: any }) {
  return (
    <div className="flex justify-between gap-3 text-xs">
      <span className="text-brand-medium-gray uppercase tracking-wide">
        {label}
      </span>
      <span className="text-white text-right flex-1">{value || "-"}</span>
    </div>
  );
}

function formatService(s?: string) {
  return s ? s.replace(/_/g, " ") : "-";
}

function formatExtra(code: string) {
  switch (code) {
    case "CHILD_SEAT":
      return "Child Seat";
    case "EXTRA_STOP":
      return "Extra Stop";
    case "MEET_GREET":
      return "Meet & Greet";
    default:
      return code;
  }
}
