import { NextResponse } from 'next/server';
import { z } from 'zod';
import { generateQuote } from '@/lib/pricing';
import { BookingQuoteRequest } from '@/lib/types/booking';

const quoteSchema = z.object({
  mode: z.enum(['point_to_point', 'hourly', 'airport', 'city_to_city']),
  pickup: z.object({ address: z.string().min(3) }),
  dropoff: z.object({ address: z.string().min(3) }).optional(),
  startDateTime: z.string().datetime(),
  hours: z.number().min(1).max(24).optional(),
  passengers: z.number().min(1).max(50),
  luggage: z.number().min(0).max(50),
  flightNumber: z.string().optional(),
  extras: z.array(z.object({ code: z.string(), quantity: z.number().optional() })).default([]),
  promoCode: z.string().optional(),
  currency: z.string().default('USD'),
});

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = quoteSchema.parse(json);
    const quote = await generateQuote(parsed as BookingQuoteRequest);
    return NextResponse.json(quote);
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: 'VALIDATION_ERROR', issues: err.issues }, { status: 400 });
    }
    console.error('Quote error', err);
    return NextResponse.json({ error: 'INTERNAL_ERROR' }, { status: 500 });
  }
}
