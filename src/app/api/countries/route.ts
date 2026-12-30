import { NextResponse } from 'next/server';
import { COUNTRIES } from '@/lib/trade/countries';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json(COUNTRIES);
}
