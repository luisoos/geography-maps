import { NextRequest, NextResponse } from 'next/server';
import { fetchAllTradeData, getTopFlows, buildFlowmapData } from '@/lib/trade/service';
import { hasComtradeApiKey } from '@/lib/trade/sample-data';
import type { FlowMode } from '@/lib/trade/types';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const year = parseInt(searchParams.get('year') ?? '2024', 10);
  const flowMode = (searchParams.get('flow') ?? 'export') as FlowMode;
  const limit = parseInt(searchParams.get('limit') ?? '200', 10);
  
  try {
    const allFlows = await fetchAllTradeData(year, flowMode);
    const topFlows = getTopFlows(allFlows, flowMode, limit);
    const flowmapData = buildFlowmapData(topFlows, flowMode);
    
    return NextResponse.json({
      year,
      flowMode,
      demo: !hasComtradeApiKey(),
      topFlows,
      flowmapData,
    });
  } catch (error) {
    console.error('Error fetching top trade flows:', error);
    return NextResponse.json(
      { error: 'Failed to fetch trade data', year, flowMode, topFlows: [], flowmapData: { locations: [], flows: [] } },
      { status: 500 }
    );
  }
}
