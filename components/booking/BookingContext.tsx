"use client";
import { createContext, useContext, useState, ReactNode } from "react";

// Expanded to include city_to_city; matches StepServiceType options
export type ServiceType =
  | "point_to_point"
  | "hourly"
  | "airport"
  | "city_to_city";

interface BookingState {
  serviceType: ServiceType | null;
  step: number;
  // Step 2 data
  pickup?: string;
  dropoff?: string;
  date?: string; // YYYY-MM-DD
  time?: string; // HH:MM
  hours?: number; // for hourly
  passengers?: number;
  luggage?: number;
  flightNumber?: string;
  // Quote (Step 3)
  vehicleOptions?: import("@/lib/types/booking").VehicleOption[];
  quoteId?: string;
  currency?: string;
  selectedVehicleId?: string;
  // Step 4 extras
  extras?: import("@/lib/types/booking").QuoteExtraSelection[];
  // Step 5 passenger details
  passengerName?: string;
  passengerEmail?: string;
  passengerPhone?: string;
  passengerNotes?: string;
}

interface BookingContextValue extends BookingState {
  setServiceType: Function;
  next: Function;
  back: Function;
  reset: Function;
  setRouteDetails: Function;
  setQuote: Function;
  selectVehicle: Function;
  setExtras: Function;
  setPassengerDetails: Function;
}

const BookingContext = createContext<BookingContextValue | undefined>(
  undefined
);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [serviceType, setServiceType] = useState<ServiceType | null>(null);
  const [step, setStep] = useState(1);
  const [state, setState] = useState<Partial<BookingState>>({
    currency: "USD",
  });

  return (
    <BookingContext.Provider
      value={{
        serviceType,
        step,
        pickup: state.pickup,
        dropoff: state.dropoff,
        date: state.date,
        time: state.time,
        hours: state.hours,
        passengers: state.passengers,
        luggage: state.luggage,
        flightNumber: state.flightNumber,
        vehicleOptions: state.vehicleOptions,
        quoteId: state.quoteId,
        currency: state.currency,
        selectedVehicleId: state.selectedVehicleId,
        extras: state.extras,
        passengerName: state.passengerName,
        passengerEmail: state.passengerEmail,
        passengerPhone: state.passengerPhone,
        passengerNotes: state.passengerNotes,
        setServiceType: (t: ServiceType) => {
          setServiceType(t);
        },
        // only 5 implemented steps currently
        next: () => setStep((s) => Math.min(5, s + 1)),
        back: () => setStep((s) => Math.max(1, s - 1)),
        reset: () => {
          setServiceType(null);
          setStep(1);
          setState({ currency: "USD" });
        },
        setRouteDetails: (data: Partial<BookingState>) =>
          setState((st) => ({ ...st, ...data })),
        setQuote: (q: {
          vehicleOptions: import("@/lib/types/booking").VehicleOption[];
          requestId: string;
          currency: string;
        }) =>
          setState((st) => ({
            ...st,
            vehicleOptions: q.vehicleOptions,
            quoteId: q.requestId,
            currency: q.currency,
          })),
        selectVehicle: (id: string) =>
          setState((st) => ({ ...st, selectedVehicleId: id })),
        setExtras: (
          extras: import("@/lib/types/booking").QuoteExtraSelection[]
        ) => setState((st) => ({ ...st, extras })),
        setPassengerDetails: (
          data: Partial<
            Pick<
              BookingState,
              | "passengerName"
              | "passengerEmail"
              | "passengerPhone"
              | "passengerNotes"
            >
          >
        ) => setState((st) => ({ ...st, ...data })),
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used within BookingProvider");
  return ctx;
}
