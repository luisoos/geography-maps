import { NextRequest, NextResponse } from 'next/server';
import { fetchAllTradeDataWithMeta, getTopFlows, buildFlowmapData } from '@/lib/trade/service';
import type { FlowMode } from '@/lib/trade/types';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const year = parseInt(searchParams.get('year') ?? '2024', 10);
  const flowMode = (searchParams.get('flow') ?? 'export') as FlowMode;
  const limit = parseInt(searchParams.get('limit') ?? '200', 10);
  
  try {
    const { flows: allFlows, demo, rateLimited } = await fetchAllTradeDataWithMeta(year, flowMode);
    const topFlows = getTopFlows(allFlows, flowMode, limit);
    const flowmapData = buildFlowmapData(topFlows, flowMode);
    
    return NextResponse.json({
      year,
      flowMode,
      demo,
      rateLimited,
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
