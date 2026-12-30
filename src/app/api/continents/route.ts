import { NextResponse } from 'next/server';
import { CONTINENT_LIST } from '@/lib/trade/continents';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json(CONTINENT_LIST);
}
