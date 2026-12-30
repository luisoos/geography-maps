import { NextRequest, NextResponse } from 'next/server';
import { fetchCountryTradeData, getTopFlows, buildFlowmapData, buildCountrySummary } from '@/lib/trade/service';
import { getCountry } from '@/lib/trade/countries';
import { hasComtradeApiKey } from '@/lib/trade/sample-data';
import type { FlowMode } from '@/lib/trade/types';

export const dynamic = 'force-dynamic';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ code: string }> }
) {
  const { code: codeStr } = await params;
  const code = parseInt(codeStr, 10);
  const searchParams = request.nextUrl.searchParams;
  const year = parseInt(searchParams.get('year') ?? '2024', 10);
  const flowMode = (searchParams.get('flow') ?? 'export') as FlowMode;
  
  const country = getCountry(code);
  if (!country) {
    return NextResponse.json({ error: 'Country not found' }, { status: 404 });
  }
  
  try {
    const exportFlows = await fetchCountryTradeData(year, code, 'export');
    const importFlows = await fetchCountryTradeData(year, code, 'import');
    
    const summary = buildCountrySummary(code, exportFlows, importFlows);
    
    const activeFlows = flowMode === 'export' ? exportFlows : importFlows;
    const topFlows = getTopFlows(activeFlows, flowMode, 50);
    const flowmapData = buildFlowmapData(topFlows, flowMode, code);
    
    return NextResponse.json({
      year,
      flowMode,
      demo: !hasComtradeApiKey(),
      summary,
      flowmapData,
    });
  } catch (error) {
    console.error(`Error fetching trade data for country ${code}:`, error);
    return NextResponse.json(
      { error: 'Failed to fetch trade data' },
      { status: 500 }
    );
  }
}
