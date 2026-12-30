import { NextRequest, NextResponse } from 'next/server';
import { fetchCountryTradeDataWithMeta, getTopFlows, buildFlowmapData, buildCountrySummary } from '@/lib/trade/service';
import { getCountry } from '@/lib/trade/countries';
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
    const [exportRes, importRes] = await Promise.all([
      fetchCountryTradeDataWithMeta(year, code, 'export'),
      fetchCountryTradeDataWithMeta(year, code, 'import'),
    ]);
    
    const summary = buildCountrySummary(code, exportRes.flows, importRes.flows);
    
    const activeFlows = flowMode === 'export' ? exportRes.flows : importRes.flows;
    const topFlows = getTopFlows(activeFlows, flowMode, 50);
    const flowmapData = buildFlowmapData(topFlows, flowMode, code);
    
    return NextResponse.json({
      year,
      flowMode,
      demo: exportRes.demo || importRes.demo,
      rateLimited: exportRes.rateLimited || importRes.rateLimited,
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
