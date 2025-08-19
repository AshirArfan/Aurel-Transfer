export type ServiceMode = 'point_to_point' | 'hourly' | 'airport' | 'city_to_city';

export interface LocationInput {
  address: string;
  lat?: number;
  lng?: number;
  placeId?: string;
  city?: string;
  country?: string;
}

export interface BookingQuoteRequest {
  mode: ServiceMode;
  pickup: LocationInput;
  dropoff?: LocationInput; // optional for hourly
  startDateTime: string; // ISO
  hours?: number; // for hourly/day hire
  passengers: number;
  luggage: number;
  flightNumber?: string; // airport
  extras: QuoteExtraSelection[];
  promoCode?: string;
  currency: string;
}

export interface QuoteExtraSelection {
  code: string; // e.g. CHILD_SEAT
  quantity?: number;
}

export interface VehicleOption {
  id: string;
  name: string;
  category: string; // Business / First / Van
  capacity: { passengers: number; luggage: number };
  features: string[];
  image?: string;
  basePrice: number; // minor units
  totalPrice: number; // computed with adjustments
  currency: string;
  available: boolean;
  priceBreakdown: PriceComponent[];
  etaMinutes?: number; // for hailing/future
}

export interface PriceComponent {
  code: string; // BASE, DISTANCE, TIME, PEAK, AIRPORT_SURCHARGE, TAX, DISCOUNT
  label: string;
  amount: number; // signed minor units
}

export interface QuoteResponse {
  requestId: string;
  expiresAt: string; // ISO
  vehicleOptions: VehicleOption[];
  currency: string;
  mode: ServiceMode;
  disclaimer?: string;
}
