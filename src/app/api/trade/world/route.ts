import { NextRequest, NextResponse } from 'next/server';
import { fetchAllTradeData, aggregateToContinents, buildFlowmapData } from '@/lib/trade/service';
import { hasComtradeApiKey } from '@/lib/trade/sample-data';
import type { FlowMode } from '@/lib/trade/types';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const year = parseInt(searchParams.get('year') ?? '2024', 10);
  const flowMode = (searchParams.get('flow') ?? 'export') as FlowMode;
  
  try {
    const allFlows = await fetchAllTradeData(year, flowMode);
    const aggregated = aggregateToContinents(allFlows, flowMode);
    const flowmapData = buildFlowmapData(aggregated, flowMode);
    
    return NextResponse.json({
      year,
      flowMode,
      demo: !hasComtradeApiKey(),
      aggregated,
      flowmapData,
    });
  } catch (error) {
    console.error('Error fetching world trade data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch trade data', year, flowMode, aggregated: [], flowmapData: { locations: [], flows: [] } },
      { status: 500 }
    );
  }
}
