"use client";
import {
  BookingProvider,
  useBooking,
} from "@/components/booking/BookingContext";
import { StepIndicator } from "@/components/booking/StepIndicator";
import { StepServiceType } from "@/components/booking/StepServiceType";
import { BookingSummary } from "@/components/booking/BookingSummary";
import { useState } from "react";
import { QuoteResponse } from "@/lib/types/booking";

function BookingSteps() {
  const { step, serviceType, vehicleOptions, selectedVehicleId } = useBooking();
  return (
    <div className="space-y-12">
      <header className="space-y-4">
        <h1 className="hero-title text-left text-5xl md:text-6xl">
          Book a Ride
        </h1>
        <p className="text-brand-light-gray max-w-2xl">
          A refined multi-step experience to secure your luxury chauffeur
          service.
        </p>
      </header>
      <StepIndicator />
      {step === 1 && (
        <div className="space-y-10">
          <StepServiceType />
          <div className="flex justify-end">
            <Step1Actions />
          </div>
        </div>
      )}
      {step === 2 && <StepRouteTime />}
      {step === 3 && <StepVehicleSelection />}
      {step === 4 && <StepExtras />}
      {step === 5 && <StepPassengerDetails />}
      {step > 3 && (
        <div className="space-y-6">
          <p className="text-brand-light-gray">
            Vehicle selected:{" "}
            <span className="text-electric-blue">{selectedVehicleId}</span>.
            Step {step} coming soon.
          </p>
          <div className="card-dark">
            Placeholder for Step {step} UI (Extras / Passengers / Payment).
          </div>
        </div>
      )}
    </div>
  );
}

function Step1Actions() {
  const { serviceType, next } = useBooking();
  return (
    <button
      type="button"
      disabled={!serviceType}
      onClick={next}
      className={
        "px-8 py-3 rounded-lg font-semibold text-sm tracking-wide transition-colors " +
        (serviceType
          ? "bg-electric-blue text-white hover:bg-cyan-blue focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
          : "bg-brand-gray text-brand-light-gray cursor-not-allowed opacity-60")
      }
    >
      Continue
    </button>
  );
}

export default function BookPage() {
  return (
    <main className="container-custom py-24">
      <BookingProvider>
        <div className="grid lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-2">
            <BookingSteps />
          </div>
          <div className="hidden lg:block">
            <BookingSummary />
          </div>
        </div>
      </BookingProvider>
    </main>
  );
}

// Step 2: Route & Time
function StepRouteTime() {
  const {
    serviceType,
    back,
    next,
    setRouteDetails,
    pickup,
    dropoff,
    date,
    time,
    hours,
    passengers,
    luggage,
    flightNumber,
  } = useBooking();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { setQuote } = useBooking() as any;

  const isHourly = serviceType === "hourly";
  const isAirport = serviceType === "airport";

  function canContinue() {
    if (!serviceType) return false;
    if (!pickup) return false;
    if (!date || !time) return false;
    if (!passengers) return false;
    if (serviceType !== "hourly" && !dropoff) return false;
    if (isHourly && !hours) return false;
    return true;
  }

  async function handleGetQuote(e: React.FormEvent) {
    e.preventDefault();
    if (!canContinue()) return;
    setSubmitting(true);
    setError(null);
    try {
      const startDateTime = new Date(`${date}T${time}:00`).toISOString();
      const body: any = {
        mode: serviceType,
        pickup: { address: pickup },
        startDateTime,
        passengers: passengers || 1,
        luggage: luggage || 0,
        extras: [],
        currency: "USD",
      };
      if (dropoff) body.dropoff = { address: dropoff };
      if (hours) body.hours = hours;
      if (flightNumber) body.flightNumber = flightNumber;
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error("Quote failed");
      const data: QuoteResponse = await res.json();
      setQuote({
        vehicleOptions: data.vehicleOptions,
        requestId: data.requestId,
        currency: data.currency,
      });
      next();
    } catch (err: any) {
      setError(err.message || "Failed to fetch quote");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleGetQuote} className="space-y-8">
      <div className="space-y-2">
        <h2 className="h2 text-white">Route & Time</h2>
        <p className="text-brand-light-gray max-w-2xl">
          Enter pickup{serviceType !== "hourly" && " and dropoff"} details,
          schedule and passengers.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="pickup"
            className="block text-sm font-medium text-brand-light-gray"
          >
            Pickup Location
          </label>
          <input
            id="pickup"
            defaultValue={pickup}
            onChange={(e) => setRouteDetails({ pickup: e.target.value })}
            required
            className="w-full rounded-md bg-brand-charcoal border border-brand-medium-gray/40 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-electric-blue"
            placeholder="e.g. 123 Main St, City"
          />
        </div>
        {serviceType !== "hourly" && (
          <div className="space-y-2">
            <label
              htmlFor="dropoff"
              className="block text-sm font-medium text-brand-light-gray"
            >
              Dropoff Location
            </label>
            <input
              id="dropoff"
              defaultValue={dropoff}
              onChange={(e) => setRouteDetails({ dropoff: e.target.value })}
              required
              className="w-full rounded-md bg-brand-charcoal border border-brand-medium-gray/40 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-electric-blue"
              placeholder="Destination address"
            />
          </div>
        )}
        <div className="space-y-2">
          <label
            htmlFor="date"
            className="block text-sm font-medium text-brand-light-gray"
          >
            Date
          </label>
          <input
            id="date"
            type="date"
            defaultValue={date}
            onChange={(e) => setRouteDetails({ date: e.target.value })}
            required
            className="w-full rounded-md bg-brand-charcoal border border-brand-medium-gray/40 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-electric-blue"
          />
        </div>
        <div className="space-y-2">
          <label
            htmlFor="time"
            className="block text-sm font-medium text-brand-light-gray"
          >
            Time
          </label>
          <input
            id="time"
            type="time"
            defaultValue={time}
            onChange={(e) => setRouteDetails({ time: e.target.value })}
            required
            className="w-full rounded-md bg-brand-charcoal border border-brand-medium-gray/40 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-electric-blue"
          />
        </div>
        {isHourly && (
          <div className="space-y-2">
            <label
              htmlFor="hours"
              className="block text-sm font-medium text-brand-light-gray"
            >
              Hours
            </label>
            <input
              id="hours"
              type="number"
              min={1}
              max={24}
              defaultValue={hours}
              onChange={(e) =>
                setRouteDetails({ hours: Number(e.target.value) })
              }
              required
              className="w-full rounded-md bg-brand-charcoal border border-brand-medium-gray/40 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-electric-blue"
            />
          </div>
        )}
        <div className="space-y-2">
          <label
            htmlFor="passengers"
            className="block text-sm font-medium text-brand-light-gray"
          >
            Passengers
          </label>
          <input
            id="passengers"
            type="number"
            min={1}
            max={50}
            defaultValue={passengers}
            onChange={(e) =>
              setRouteDetails({ passengers: Number(e.target.value) })
            }
            required
            className="w-full rounded-md bg-brand-charcoal border border-brand-medium-gray/40 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-electric-blue"
          />
        </div>
        <div className="space-y-2">
          <label
            htmlFor="luggage"
            className="block text-sm font-medium text-brand-light-gray"
          >
            Luggage
          </label>
          <input
            id="luggage"
            type="number"
            min={0}
            max={50}
            defaultValue={luggage}
            onChange={(e) =>
              setRouteDetails({ luggage: Number(e.target.value) })
            }
            required
            className="w-full rounded-md bg-brand-charcoal border border-brand-medium-gray/40 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-electric-blue"
          />
        </div>
        {isAirport && (
          <div className="space-y-2 md:col-span-2">
            <label className="block text-sm font-medium text-brand-light-gray">
              Flight Number (optional)
            </label>
            <input
              defaultValue={flightNumber}
              onChange={(e) =>
                setRouteDetails({ flightNumber: e.target.value })
              }
              className="w-full rounded-md bg-brand-charcoal border border-brand-medium-gray/40 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-electric-blue"
              placeholder="e.g. BA2490"
            />
          </div>
        )}
      </div>
      {error && <p className="text-sm text-red-400">{error}</p>}
      <div className="flex items-center justify-between pt-2">
        <button
          type="button"
          onClick={back}
          className="text-sm text-brand-light-gray hover:text-white transition-colors"
        >
          Back
        </button>
        <button
          type="submit"
          disabled={!canContinue() || submitting}
          className={
            "px-8 py-3 rounded-lg font-semibold text-sm tracking-wide transition-colors " +
            (canContinue()
              ? "bg-electric-blue text-white hover:bg-cyan-blue"
              : "bg-brand-gray text-brand-light-gray cursor-not-allowed opacity-60")
          }
        >
          {submitting ? "Calculating..." : "Get Quote"}
        </button>
      </div>
    </form>
  );
}

// Step 3: Vehicle selection
function StepVehicleSelection() {
  const { vehicleOptions, back, next, selectVehicle, selectedVehicleId } =
    useBooking();
  if (!vehicleOptions) {
    return (
      <div className="space-y-6">
        <p className="text-sm text-brand-light-gray">
          No vehicle options loaded. Go back and request a quote again.
        </p>
        <button onClick={back} className="underline text-electric-blue text-sm">
          Back
        </button>
      </div>
    );
  }
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="h2 text-white">Select Your Vehicle</h2>
        <p className="text-brand-light-gray">
          Choose one of the available options below.
        </p>
      </div>
      <ul className="space-y-4">
        {vehicleOptions.map((v) => {
          const active = selectedVehicleId === v.id;
          return (
            <li key={v.id}>
              <button
                type="button"
                onClick={() => selectVehicle(v.id)}
                className={
                  "w-full text-left p-6 rounded-xl border transition flex flex-col md:flex-row md:items-center gap-4 " +
                  (active
                    ? "border-electric-blue bg-brand-charcoal/70"
                    : "border-brand-medium-gray/30 bg-brand-charcoal hover:border-electric-blue/60")
                }
              >
                <div className="flex-1">
                  <p className="font-semibold text-white tracking-wide">
                    {v.name}{" "}
                    <span className="text-xs text-brand-light-gray font-normal">
                      ({v.category})
                    </span>
                  </p>
                  <p className="text-xs text-brand-light-gray mt-1">
                    Capacity {v.capacity.passengers} pax / {v.capacity.luggage}{" "}
                    luggage
                  </p>
                  <p className="text-xs text-brand-light-gray mt-1">
                    Features: {v.features.join(", ")}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-electric-blue font-semibold text-lg">
                    {(v.totalPrice / 100).toFixed(2)} {v.currency}
                  </p>
                  <p className="text-[10px] text-brand-light-gray">
                    incl. taxes & fees
                  </p>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="flex items-center justify-between pt-2">
        <button
          type="button"
          onClick={back}
          className="text-sm text-brand-light-gray hover:text-white transition-colors"
        >
          Back
        </button>
        <button
          type="button"
          disabled={!selectedVehicleId}
          onClick={next}
          className={
            "px-8 py-3 rounded-lg font-semibold text-sm tracking-wide transition-colors " +
            (selectedVehicleId
              ? "bg-electric-blue text-white hover:bg-cyan-blue"
              : "bg-brand-gray text-brand-light-gray cursor-not-allowed opacity-60")
          }
        >
          Continue
        </button>
      </div>
    </div>
  );
}

// Step 4: Extras selection (simplified placeholder UI)
function StepExtras() {
  const { back, next, extras = [], setExtras } = useBooking() as any;
  const AVAILABLE = [
    { code: "CHILD_SEAT", label: "Child Seat" },
    { code: "EXTRA_STOP", label: "Extra Stop" },
    { code: "MEET_GREET", label: "Meet & Greet" },
  ];
  function toggle(code: string) {
    if (extras.find((e: any) => e.code === code)) {
      setExtras(extras.filter((e: any) => e.code !== code));
    } else {
      setExtras([...extras, { code }]);
    }
  }
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="h2 text-white">Extras & Add-ons</h2>
        <p className="text-brand-light-gray">
          Personalize your ride with optional services.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {AVAILABLE.map((a) => {
          const active = !!extras.find((e: any) => e.code === a.code);
          return (
            <button
              key={a.code}
              type="button"
              onClick={() => toggle(a.code)}
              className={
                "p-4 rounded-lg border text-sm font-medium transition " +
                (active
                  ? "border-electric-blue bg-brand-charcoal"
                  : "border-brand-medium-gray/30 bg-brand-charcoal hover:border-electric-blue/50")
              }
            >
              {a.label}
            </button>
          );
        })}
      </div>
      <div className="flex items-center justify-between pt-2">
        <button
          type="button"
          onClick={back}
          className="text-sm text-brand-light-gray hover:text-white transition-colors"
        >
          Back
        </button>
        <button
          type="button"
          onClick={next}
          className="px-8 py-3 rounded-lg font-semibold text-sm tracking-wide bg-electric-blue text-white hover:bg-cyan-blue"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

// Step 5: Passenger details (simplified)
function StepPassengerDetails() {
  const {
    back,
    next,
    passengerName,
    passengerEmail,
    passengerPhone,
    passengerNotes,
    setPassengerDetails,
  } = useBooking() as any;
  const canContinue = passengerName && passengerEmail;
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (canContinue) next();
      }}
      className="space-y-8"
    >
      <div className="space-y-2">
        <h2 className="h2 text-white">Passenger Details</h2>
        <p className="text-brand-light-gray">
          Provide the main passenger contact information.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="pname"
            className="block text-sm font-medium text-brand-light-gray"
          >
            Full Name
          </label>
          <input
            id="pname"
            defaultValue={passengerName}
            onChange={(e) =>
              setPassengerDetails({ passengerName: e.target.value })
            }
            required
            className="w-full rounded-md bg-brand-charcoal border border-brand-medium-gray/40 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-electric-blue"
          />
        </div>
        <div className="space-y-2">
          <label
            htmlFor="pemail"
            className="block text-sm font-medium text-brand-light-gray"
          >
            Email
          </label>
          <input
            id="pemail"
            type="email"
            defaultValue={passengerEmail}
            onChange={(e) =>
              setPassengerDetails({ passengerEmail: e.target.value })
            }
            required
            className="w-full rounded-md bg-brand-charcoal border border-brand-medium-gray/40 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-electric-blue"
          />
        </div>
        <div className="space-y-2">
          <label
            htmlFor="pphone"
            className="block text-sm font-medium text-brand-light-gray"
          >
            Phone
          </label>
          <input
            id="pphone"
            type="tel"
            defaultValue={passengerPhone}
            onChange={(e) =>
              setPassengerDetails({ passengerPhone: e.target.value })
            }
            className="w-full rounded-md bg-brand-charcoal border border-brand-medium-gray/40 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-electric-blue"
          />
        </div>
        <div className="space-y-2 md:col-span-2">
          <label
            htmlFor="pnotes"
            className="block text-sm font-medium text-brand-light-gray"
          >
            Notes (optional)
          </label>
          <textarea
            id="pnotes"
            defaultValue={passengerNotes}
            onChange={(e) =>
              setPassengerDetails({ passengerNotes: e.target.value })
            }
            rows={4}
            className="w-full rounded-md bg-brand-charcoal border border-brand-medium-gray/40 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-electric-blue"
          />
        </div>
      </div>
      <div className="flex items-center justify-between pt-2">
        <button
          type="button"
          onClick={back}
          className="text-sm text-brand-light-gray hover:text-white transition-colors"
        >
          Back
        </button>
        <button
          type="submit"
          disabled={!canContinue}
          className={
            "px-8 py-3 rounded-lg font-semibold text-sm tracking-wide transition-colors " +
            (canContinue
              ? "bg-electric-blue text-white hover:bg-cyan-blue"
              : "bg-brand-gray text-brand-light-gray cursor-not-allowed opacity-60")
          }
        >
          Continue
        </button>
      </div>
    </form>
  );
}
