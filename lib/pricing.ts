import { BookingQuoteRequest, QuoteResponse, VehicleOption, PriceComponent } from './types/booking';
import { randomUUID } from 'crypto';

// Placeholder vehicle data (Phase 1 static). In Phase 2 fetch from DB (Supabase)
interface VehicleStatic {
  id: string;
  name: string;
  category: string;
  capacity: { passengers: number; luggage: number };
  features: string[];
  image?: string;
  baseFare: number;
}

const VEHICLES: VehicleStatic[] = [
  {
    id: 'sedan-business',
    name: 'Business Sedan',
    category: 'Business',
    capacity: { passengers: 3, luggage: 2 },
    features: ['Leather interior', 'Bottled water', 'Professional chauffeur'],
  image: '/images/vehicles/business-sedan.jpg',
  baseFare: 4500,
  },
  {
    id: 'suv-premium',
    name: 'Premium SUV',
    category: 'First',
    capacity: { passengers: 5, luggage: 5 },
    features: ['Executive comfort', 'On-board WiFi', 'Extra luggage space'],
  image: '/images/vehicles/premium-suv.jpg',
  baseFare: 7000,
  },
];

interface DistanceResult { km: number; minutes: number; }

async function estimateDistance(): Promise<DistanceResult> {
  // TODO integrate Mapbox/Google. Placeholder fixed distance/time.
  return { km: 25, minutes: 40 };
}

function applyPricingRules(base: number, req: BookingQuoteRequest, dist: DistanceResult): { total: number; breakdown: PriceComponent[] } {
  const breakdown: PriceComponent[] = [];
  breakdown.push({ code: 'BASE', label: 'Base Fare', amount: base });

  if (req.mode !== 'hourly') {
    const distanceComponent = Math.round(dist.km * 120); // 1.20 per km *100
    breakdown.push({ code: 'DISTANCE', label: 'Distance', amount: distanceComponent });
  }
  if (req.mode === 'hourly' && req.hours) {
    const hourlyComponent = req.hours * 5000; // placeholder 50.00 per hour
    breakdown.push({ code: 'TIME', label: 'Duration', amount: hourlyComponent });
  }
  // Peak time example (placeholder: evening 17-20 UTC)
  const hour = new Date(req.startDateTime).getUTCHours();
  if (hour >= 17 && hour <= 20) {
    const peak = Math.round(base * 0.2);
    breakdown.push({ code: 'PEAK', label: 'Peak Adjustment', amount: peak });
  }
  // Airport surcharge
  if (req.mode === 'airport') {
    breakdown.push({ code: 'AIRPORT', label: 'Airport Surcharge', amount: 1500 });
  }
  // Extras placeholder cost
  req.extras.forEach(e => breakdown.push({ code: `EXTRA_${e.code}`, label: `Extra: ${e.code}`, amount: 1000 * (e.quantity ?? 1) }));
  // Tax 10%
  const subtotal = breakdown.reduce((s, c) => s + c.amount, 0);
  const tax = Math.round(subtotal * 0.1);
  breakdown.push({ code: 'TAX', label: 'Tax', amount: tax });

  // Promo code simplistic
  if (req.promoCode === 'WELCOME10') {
    const discount = Math.round(subtotal * -0.1);
    breakdown.push({ code: 'DISCOUNT', label: 'Promo WELCOME10', amount: discount });
  }

  const total = breakdown.reduce((s, c) => s + c.amount, 0);
  return { total, breakdown };
}

export async function generateQuote(req: BookingQuoteRequest): Promise<QuoteResponse> {
  const distance = await estimateDistance();
  const vehicleOptions: VehicleOption[] = VEHICLES.map(v => {
    const { total, breakdown } = applyPricingRules(v.baseFare, req, distance);
    return {
      id: v.id,
      name: v.name,
      category: v.category,
      capacity: v.capacity,
      features: v.features,
      image: v.image,
      basePrice: v.baseFare,
      totalPrice: total,
      currency: req.currency,
      available: true,
      priceBreakdown: breakdown,
    };
  });

  return {
    requestId: randomUUID(),
    expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
    vehicleOptions,
    currency: req.currency,
    mode: req.mode,
    disclaimer: 'Prices are estimates and may vary based on actual route & conditions.'
  };
}
