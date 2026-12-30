'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import DeckGL from '@deck.gl/react';
import { ScatterplotLayer, ArcLayer } from '@deck.gl/layers';
import type { PickingInfo } from '@deck.gl/core';
import { Map as BaseMap } from 'react-map-gl/maplibre';
import { setWorkerUrl } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import {
  BASEMAPS_BY_ID,
  DEFAULT_BASEMAP_ID,
  buildRasterMapStyle,
  setMapLibreWorkerSync,
  type BasemapId,
} from '@/lib/maps/basemaps';
import type {
  FlowMode,
  FlowmapLocation,
  FlowmapFlow,
  AggregatedFlow,
  CountryTradeSummary,
  TradeStrings,
} from '@/lib/trade/types';
import { COUNTRIES_BY_CODE } from '@/lib/trade/countries';
import { MapTooltip } from './MapTooltip';
import { InfoPanel } from './InfoPanel';
import { Controls } from './Controls';
import { LoadingOverlay } from './LoadingOverlay';

setMapLibreWorkerSync(setWorkerUrl);

const INITIAL_VIEW_STATE = {
  longitude: 12,
  latitude: 32,
  zoom: 1.7,
  pitch: 0,
  bearing: 0,
};

const COUNTRY_ZOOM_THRESHOLD = 3.2;
const FLOW_BLUE_LIGHT: [number, number, number] = [10, 132, 255];
const FLOW_BLUE_DARK: [number, number, number] = [74, 175, 255];

type WorldResponse = {
  year: number;
  flowMode: FlowMode;
  demo: boolean;
  rateLimited?: boolean;
  aggregated: AggregatedFlow[];
  flowmapData: { locations: FlowmapLocation[]; flows: FlowmapFlow[] };
};

type TopResponse = {
  year: number;
  flowMode: FlowMode;
  demo: boolean;
  rateLimited?: boolean;
  topFlows: AggregatedFlow[];
  flowmapData: { locations: FlowmapLocation[]; flows: FlowmapFlow[] };
};

type CountryResponse = {
  year: number;
  flowMode: FlowMode;
  demo: boolean;
  rateLimited?: boolean;
  summary: CountryTradeSummary | null;
  flowmapData: { locations: FlowmapLocation[]; flows: FlowmapFlow[] };
};

type FlowLine = {
  sourcePosition: [number, number];
  targetPosition: [number, number];
  origin: string;
  dest: string;
  originName: string;
  destName: string;
  count: number;
};

type LocationDot = FlowmapLocation & {
  incoming: number;
  outgoing: number;
  total: number;
};

type TooltipState = {
  x: number;
  y: number;
  type: 'flow' | 'location';
  originName?: string;
  destName?: string;
  count?: number;
  locationName?: string;
  incoming?: number;
  outgoing?: number;
};

function useTradeData(
  year: number,
  flowMode: FlowMode,
  selectedCountry: number | null,
) {
  const [worldData, setWorldData] = useState<WorldResponse | null>(null);
  const [topData, setTopData] = useState<TopResponse | null>(null);
  const [countryData, setCountryData] = useState<CountryResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [demo, setDemo] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(false);

    if (selectedCountry) {
      setWorldData(null);
      setTopData(null);
      setCountryData(null);

      fetch(`/api/trade/country/${selectedCountry}?year=${year}&flow=${flowMode}`)
        .then((r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          return r.json();
        })
        .then((data: CountryResponse) => {
          if (!cancelled) {
            setCountryData(data);
            setDemo(Boolean(data.demo));
            setLoading(false);
          }
        })
        .catch(() => {
          if (!cancelled) {
            setError(true);
            setLoading(false);
          }
        });
    } else {
      setCountryData(null);
      Promise.all([
        fetch(`/api/trade/world?year=${year}&flow=${flowMode}`).then((r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          return r.json();
        }),
        fetch(`/api/trade/top?year=${year}&flow=${flowMode}&limit=400`).then((r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          return r.json();
        }),
      ])
        .then(([world, top]: [WorldResponse, TopResponse]) => {
          if (!cancelled) {
            setWorldData(world);
            setTopData(top);
            setDemo(Boolean(world.demo || top.demo));
            setLoading(false);
          }
        })
        .catch(() => {
          if (!cancelled) {
            setError(true);
            setLoading(false);
          }
        });
    }

    return () => {
      cancelled = true;
    };
  }, [year, flowMode, selectedCountry]);

  return { worldData, topData, countryData, loading, demo, error };
}

type TradeMapProps = {
  lang: 'de' | 'en';
  strings: TradeStrings;
};

export default function TradeMap({ lang, strings }: TradeMapProps) {
  const [viewState, setViewState] = useState(INITIAL_VIEW_STATE);
  const [year, setYear] = useState(2024);
  const [flowMode, setFlowMode] = useState<FlowMode>('export');
  const [basemap, setBasemap] = useState<BasemapId>(DEFAULT_BASEMAP_ID);
  const [selectedCountry, setSelectedCountry] = useState<number | null>(null);
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const deckRef = useRef<any>(null);
  const maps = useRef<
    | { flyTo: (opts: Record<string, unknown>) => void; getZoom: () => number }
    | undefined
  >(undefined);

  const activeBasemap = BASEMAPS_BY_ID[basemap];
  const mapStyle = useMemo(() => buildRasterMapStyle(basemap), [basemap]);
  const flowColor = activeBasemap.isDark ? FLOW_BLUE_DARK : FLOW_BLUE_LIGHT;
  const dotFill: [number, number, number] = activeBasemap.isDark
    ? [18, 30, 46]
    : [237, 247, 255];

  const { worldData, topData, countryData, loading, demo, error } = useTradeData(
    year,
    flowMode,
    selectedCountry,
  );

  const handleViewStateChange = useCallback(({ viewState: vs }: any) => {
    setViewState(vs);
    setTooltip(null);
  }, []);

  const flyToCountry = useCallback((lat: number, lon: number, zoom = 5.2) => {
    maps.current?.flyTo({
      center: [lon, lat],
      zoom,
      duration: 1600,
      curve: 1.4,
      speed: 1.2,
    });
  }, []);

  const flyToWorld = useCallback(() => {
    maps.current?.flyTo({
      center: [INITIAL_VIEW_STATE.longitude, INITIAL_VIEW_STATE.latitude],
      zoom: INITIAL_VIEW_STATE.zoom,
      duration: 1600,
      speed: 1.2,
    });
  }, []);

  const handleCountrySelect = useCallback(
    (code: number) => {
      setSelectedCountry(code);
      const country = COUNTRIES_BY_CODE.get(code);
      if (country) {
        flyToCountry(country.lat, country.lon);
      }
    },
    [flyToCountry],
  );

  const handleBack = useCallback(() => {
    setSelectedCountry(null);
    setTooltip(null);
    flyToWorld();
  }, [flyToWorld]);

  const currentZoom = viewState.zoom;
  const isZoomedIn = currentZoom >= COUNTRY_ZOOM_THRESHOLD;

  const flowmapData = useMemo((): { locations: FlowmapLocation[]; flows: FlowmapFlow[] } | undefined => {
    const data = selectedCountry
      ? countryData?.flowmapData
      : isZoomedIn
        ? topData?.flowmapData
        : worldData?.flowmapData;

    if (!data) return undefined;
    return data;
  }, [selectedCountry, countryData, isZoomedIn, topData, worldData]);

  const locationStats = useMemo(() => {
    const stats = new Map<string, { incoming: number; outgoing: number }>();
    flowmapData?.flows.forEach((f) => {
      const o = stats.get(f.origin) ?? { incoming: 0, outgoing: 0 };
      o.outgoing += f.count;
      stats.set(f.origin, o);
      const d = stats.get(f.dest) ?? { incoming: 0, outgoing: 0 };
      d.incoming += f.count;
      stats.set(f.dest, d);
    });
    return stats;
  }, [flowmapData]);

  const locationDots = useMemo(() => {
    if (!flowmapData) return { dots: [] as LocationDot[], maxTotal: 0 };
    const dots: LocationDot[] = flowmapData.locations.map((l) => {
      const s = locationStats.get(l.id) ?? { incoming: 0, outgoing: 0 };
      return {
        ...l,
        incoming: s.incoming,
        outgoing: s.outgoing,
        total: s.incoming + s.outgoing,
      };
    });
    const maxTotal = Math.max(1, ...dots.map((d) => d.total));
    return { dots, maxTotal };
  }, [flowmapData, locationStats]);

  const flowLines = useMemo(() => {
    if (!flowmapData) return { lines: [] as FlowLine[], maxCount: 1 };
    const pos = new Map(flowmapData.locations.map((l) => [l.id, [l.lon, l.lat] as [number, number]]));
    const names = new Map(flowmapData.locations.map((l) => [l.id, l.name]));
    const lines: FlowLine[] = [];
    let maxCount = 0;
    flowmapData.flows.forEach((f) => {
      const sourcePosition = pos.get(f.origin);
      const targetPosition = pos.get(f.dest);
      if (!sourcePosition || !targetPosition) return;
      lines.push({
        sourcePosition,
        targetPosition,
        origin: f.origin,
        dest: f.dest,
        originName: names.get(f.origin) ?? f.origin,
        destName: names.get(f.dest) ?? f.dest,
        count: f.count,
      });
      maxCount = Math.max(maxCount, f.count);
    });
    return { lines, maxCount: Math.max(1, maxCount) };
  }, [flowmapData]);

  const handleFlowHover = useCallback((info: PickingInfo) => {
    const line = info.object as FlowLine | undefined;
    if (!line) {
      setTooltip(null);
      return;
    }
    setTooltip({
      x: info.x,
      y: info.y,
      type: 'flow',
      originName: line.originName,
      destName: line.destName,
      count: line.count,
    });
  }, []);

  const handleLocationHover = useCallback((info: PickingInfo) => {
    const dot = info.object as LocationDot | undefined;
    if (!dot) {
      setTooltip(null);
      return;
    }
    setTooltip({
      x: info.x,
      y: info.y,
      type: 'location',
      locationName: dot.name,
      incoming: dot.incoming,
      outgoing: dot.outgoing,
    });
  }, []);

  const handleLocationClick = useCallback(
    (info: PickingInfo) => {
      const dot = info.object as LocationDot | undefined;
      if (!dot) return;
      const numId = Number(dot.id);
      if (!Number.isNaN(numId) && COUNTRIES_BY_CODE.has(numId)) {
        handleCountrySelect(numId);
      }
    },
    [handleCountrySelect],
  );

  const layers = useMemo(
    () => [
      new ScatterplotLayer<LocationDot>({
        id: 'trade-locations',
        data: locationDots.dots,
        pickable: true,
        stroked: true,
        filled: true,
        radiusUnits: 'pixels',
        radiusMinPixels: 0.5,
        getPosition: (d) => [d.lon, d.lat],
        getRadius: (d) => 3 + 16 * Math.sqrt(d.total / locationDots.maxTotal),
        getFillColor: dotFill,
        getLineColor: flowColor,
        getLineWidth: 1.5,
        lineWidthUnits: 'pixels',
        onHover: handleLocationHover,
        onClick: handleLocationClick,
        updateTriggers: {
          getFillColor: [basemap],
          getLineColor: [basemap],
        },
      }),
      new ArcLayer<FlowLine>({
        id: 'trade-flows',
        data: flowLines.lines,
        pickable: true,
        opacity: activeBasemap.isDark ? 0.92 : 0.85,
        widthUnits: 'pixels',
        widthMinPixels: 0.4,
        widthMaxPixels: 24,
        getSourcePosition: (d) => d.sourcePosition,
        getTargetPosition: (d) => d.targetPosition,
        getSourceColor: flowColor,
        getTargetColor: flowColor,
        getWidth: (d) => 1 + 7 * Math.sqrt(d.count / flowLines.maxCount),
        onHover: handleFlowHover,
        updateTriggers: {
          getSourceColor: [basemap],
          getTargetColor: [basemap],
        },
      }),
    ],
    [
      locationDots,
      flowLines,
      dotFill,
      flowColor,
      activeBasemap.isDark,
      basemap,
      handleLocationHover,
      handleLocationClick,
      handleFlowHover,
    ],
  );

  return (
    <div
      className="trade-root"
      style={{
        position: 'fixed',
        inset: 0,
        overflow: 'hidden',
        background: activeBasemap.backgroundColor,
      }}
    >
      <DeckGL
        ref={deckRef}
        width="100%"
        height="100%"
        viewState={viewState}
        onViewStateChange={handleViewStateChange}
        controller={{
          inertia: true,
          scrollZoom: { smooth: true, speed: 0.6 },
          dragPan: true,
          dragRotate: false,
          touchZoom: true,
          doubleClickZoom: false,
        }}
        layers={layers}
        getCursor={({ isDragging }) => (isDragging ? 'grabbing' : 'default')}
      >
        <BaseMap
          ref={(m) => {
            maps.current = m?.getMap?.() as typeof maps.current;
          }}
          mapStyle={mapStyle}
          attributionControl={false}
          style={{ position: 'absolute', width: '100%', height: '100%' }}
        />
      </DeckGL>

      <LoadingOverlay
        loading={loading}
        error={error}
        demo={demo}
        strings={strings}
        attributionHtml={activeBasemap.attributionHtml}
      />

      <Controls
        lang={lang}
        year={year}
        flowMode={flowMode}
        basemap={basemap}
        selectedCountry={selectedCountry}
        onYearChange={setYear}
        onFlowModeChange={setFlowMode}
        onBasemapChange={setBasemap}
        onBack={handleBack}
        strings={strings}
      />

      <InfoPanel
        summary={countryData?.summary ?? null}
        flowMode={flowMode}
        onClose={handleBack}
        strings={strings}
      />

      {tooltip && (
        <MapTooltip
          x={tooltip.x}
          y={tooltip.y}
          type={tooltip.type}
          originName={tooltip.originName}
          destName={tooltip.destName}
          count={tooltip.count}
          locationName={tooltip.locationName}
          incoming={tooltip.incoming}
          outgoing={tooltip.outgoing}
          strings={strings}
        />
      )}
    </div>
  );
}