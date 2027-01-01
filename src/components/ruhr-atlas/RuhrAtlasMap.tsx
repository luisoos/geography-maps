'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Map as BaseMap,
  Marker,
  ScaleControl,
  type MapLayerMouseEvent,
  type MapRef,
} from 'react-map-gl/maplibre';
import type { FeatureCollection, Geometry } from 'geojson';
import type { StyleSpecification } from 'maplibre-gl';
import { setWorkerUrl } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { ArrowDownRight, ArrowUpRight, Minus, Plus, RotateCcw } from 'lucide-react';
import {
  BASEMAPS_BY_ID,
  DEFAULT_BASEMAP_ID,
  setMapLibreWorkerSync,
  type BasemapId,
} from '@/lib/maps/basemaps';
import {
  STATUS_COLORS,
  SYMBOL_LABELS,
  getEntry,
  statusDelta,
  type CityProfile,
  type Decade,
  type Status,
} from '@/lib/ruhr-atlas/data';
import { RUHR_SYMBOL_LOCATIONS } from '@/lib/ruhr-atlas/symbol-locations';
import { AtlasSymbol } from './AtlasSymbols';

setMapLibreWorkerSync(setWorkerUrl);

export const RUHR_BOUNDS: [[number, number], [number, number]] = [
  [6.2929, 51.2132],
  [7.9975, 51.8219],
];

// Winding-order-safe planar centroid for Polygon/MultiPolygon GeoJSON features
function planarCentroid(geometry: Geometry): [number, number] | null {
  const rings: number[][][] =
    geometry.type === 'Polygon'
      ? [geometry.coordinates[0]]
      : geometry.type === 'MultiPolygon'
        ? geometry.coordinates.map((p) => p[0])
        : [];
  if (rings.length === 0) return null;

  let bestRing = rings[0];
  let bestArea = -1;
  for (const ring of rings) {
    let area = 0;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      area += ring[j][0] * ring[i][1] - ring[i][0] * ring[j][1];
    }
    const absArea = Math.abs(area);
    if (absArea > bestArea) {
      bestArea = absArea;
      bestRing = ring;
    }
  }

  let areaSum = 0;
  let cx = 0;
  let cy = 0;
  for (let i = 0, j = bestRing.length - 1; i < bestRing.length; j = i++) {
    const f = bestRing[j][0] * bestRing[i][1] - bestRing[i][0] * bestRing[j][1];
    areaSum += f;
    cx += (bestRing[j][0] + bestRing[i][0]) * f;
    cy += (bestRing[j][1] + bestRing[i][1]) * f;
  }
  if (Math.abs(areaSum) < 1e-12) return null;
  const scale = 3 * areaSum;
  return [cx / scale, cy / scale];
}

type MuniProps = {
  id: string;
  name: string;
  fill: string;
  status: number;
  delta: number;
  hasProfile: boolean;
};

type Props = {
  municipalities: FeatureCollection<Geometry, { id: string; name: string }>;
  waterways: FeatureCollection<Geometry, { name?: string; kind?: string }>;
  cities: CityProfile[];
  decade: Decade;
  selectedId: string | null;
  onSelect: (id: string, name?: string) => void;
  lang: 'de' | 'en';
  basemap?: BasemapId;
  compact?: boolean;
};

type HoverState = {
  id: string;
  name: string;
  status: number;
  delta: number;
  hasProfile: boolean;
  x: number;
  y: number;
};

export default function RuhrAtlasMap({
  municipalities,
  waterways,
  cities,
  decade,
  selectedId,
  onSelect,
  lang,
  basemap = DEFAULT_BASEMAP_ID,
  compact = false,
}: Props) {
  const mapRef = useRef<MapRef | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hover, setHover] = useState<HoverState | null>(null);
  const [, setZoom] = useState(compact ? 7.6 : 8.5);
  const [isLoaded, setIsLoaded] = useState(false);

  const activeBasemap = BASEMAPS_BY_ID[basemap] ?? BASEMAPS_BY_ID[DEFAULT_BASEMAP_ID];
  const byId = useMemo(() => new Map(cities.map((c) => [c.id, c])), [cities]);

  const enrichedMunicipalities = useMemo((): FeatureCollection<Geometry, MuniProps> => {
    return {
      type: 'FeatureCollection',
      features: municipalities.features.map((f) => {
        const id = String(f.properties?.id ?? '');
        const name = String(f.properties?.name ?? '');
        const city = byId.get(id);
        const entry = city ? getEntry(city, decade) : null;
        const delta = city ? statusDelta(city, decade) : 0;
        const fill = entry ? STATUS_COLORS[entry.status as Status].fill : '#cbd5e1';
        return {
          type: 'Feature',
          id,
          geometry: f.geometry,
          properties: {
            id,
            name,
            fill,
            status: entry ? entry.status : 0,
            delta,
            hasProfile: Boolean(city),
          },
        };
      }),
    };
  }, [municipalities, byId, decade]);

  const centroids = useMemo(() => {
    return municipalities.features
      .map((f) => {
        const id = String(f.properties?.id ?? '');
        const name = String(f.properties?.name ?? '');
        const city = byId.get(id);
        if (!city) return null;
        const pt = planarCentroid(f.geometry);
        if (!pt || !Number.isFinite(pt[0]) || !Number.isFinite(pt[1])) return null;
        const entry = getEntry(city, decade);
        const delta = statusDelta(city, decade);
        return {
          id,
          name,
          lon: pt[0],
          lat: pt[1],
          entry,
          delta,
          priority: id === selectedId ? 100 : entry.status * 2 + (delta !== 0 ? 1 : 0),
        };
      })
      .filter(Boolean) as Array<{
        id: string;
        name: string;
        lon: number;
        lat: number;
        entry: ReturnType<typeof getEntry>;
        delta: number;
        priority: number;
      }>;
  }, [municipalities, byId, decade, selectedId]);

  // Keep every city symbol on the map. At crowded levels, this is preferable to
  // hiding the economic/cultural information entirely.
  const visibleMarkers = centroids;
  const symbolMarkers = useMemo(
    () => visibleMarkers.flatMap((city) => {
      const locatedSymbols = city.entry.symbols.flatMap((symbol) => {
        const location = RUHR_SYMBOL_LOCATIONS[city.id]?.[symbol];
        return location ? [{ symbol, ...location }] : [];
      });
      const citySymbols = city.entry.symbols.filter(
        (symbol) => !RUHR_SYMBOL_LOCATIONS[city.id]?.[symbol],
      );
      return [
        ...(citySymbols.length > 0
          ? [{
              city,
              symbols: citySymbols,
              longitude: city.lon,
              latitude: city.lat,
              place: 'Stadtgebiet (kein Einzelstandort hinterlegt)',
            }]
          : []),
        ...locatedSymbols.map((location) => ({
          city,
          symbols: [location.symbol],
          longitude: location.longitude,
          latitude: location.latitude,
          place: location.place,
        })),
      ];
    }),
    [visibleMarkers],
  );

  const latestDataRef = useRef({ enrichedMunicipalities, selectedId, hoverId: hover?.id ?? '' });
  latestDataRef.current = { enrichedMunicipalities, selectedId, hoverId: hover?.id ?? '' };

  const syncDynamicLayers = useCallback(() => {
    const map = mapRef.current?.getMap?.();
    if (!map) return;
    const { enrichedMunicipalities: data, selectedId: sel, hoverId } = latestDataRef.current;
    try {
      const src = map.getSource('ruhr-municipalities') as
        | { setData?: (fc: FeatureCollection) => void }
        | undefined;
      if (src?.setData) {
        src.setData(data);
      }
      if (map.getLayer('ruhr-muni-selected')) {
        map.setFilter('ruhr-muni-selected', ['==', ['get', 'id'], sel ?? '']);
      }
      if (map.getLayer('ruhr-muni-selected-halo')) {
        map.setFilter('ruhr-muni-selected-halo', ['==', ['get', 'id'], sel ?? '']);
      }
      if (map.getLayer('ruhr-muni-hover')) {
        map.setFilter('ruhr-muni-hover', ['==', ['get', 'id'], hoverId]);
      }
    } catch {
      // style may still be initializing
    }
  }, []);

  // Unified MapLibre style: ONLY recreated when the active basemap or compact flag changes,
  // so hover, click, and decade transitions never flicker or reload raster tiles.
  const mapStyle = useMemo((): StyleSpecification => {
    const isDark = activeBasemap.isDark;
    const fillOpacity =
      activeBasemap.category === 'satellite'
        ? 0.48
        : activeBasemap.category === 'data'
          ? 0.62
          : 0.54;
    const borderColor = isDark ? 'rgba(255,255,255,0.45)' : 'rgba(51,65,85,0.55)';
    const selectedColor = isDark ? '#ffffff' : '#0f172a';
    const riverColor = isDark ? '#60a5fa' : '#2563eb';

    const sources: StyleSpecification['sources'] = {
      'basemap-base': {
        type: 'raster',
        tiles: activeBasemap.tiles,
        tileSize: activeBasemap.tileSize,
        maxzoom: activeBasemap.maxzoom,
        attribution: activeBasemap.attribution,
      },
      'ruhr-municipalities': {
        type: 'geojson',
        data: latestDataRef.current.enrichedMunicipalities,
      },
      'ruhr-waterways': {
        type: 'geojson',
        data: waterways,
      },
    };

    const layers: StyleSpecification['layers'] = [
      {
        id: 'basemap-background',
        type: 'background',
        paint: { 'background-color': activeBasemap.backgroundColor },
      },
      {
        id: 'basemap-base-layer',
        type: 'raster',
        source: 'basemap-base',
        minzoom: 0,
        maxzoom: 22,
      },
      {
        id: 'ruhr-muni-fill',
        type: 'fill',
        source: 'ruhr-municipalities',
        paint: {
          'fill-color': ['get', 'fill'],
          'fill-opacity': fillOpacity,
        },
      },
      {
        id: 'ruhr-waterways-river',
        type: 'line',
        source: 'ruhr-waterways',
        filter: ['!=', ['get', 'kind'], 'canal'],
        paint: {
          'line-color': riverColor,
          'line-width': ['interpolate', ['linear'], ['zoom'], 7, 1.2, 11, 2.6],
          'line-opacity': 0.85,
        },
      },
      {
        id: 'ruhr-waterways-canal',
        type: 'line',
        source: 'ruhr-waterways',
        filter: ['==', ['get', 'kind'], 'canal'],
        paint: {
          'line-color': riverColor,
          'line-width': ['interpolate', ['linear'], ['zoom'], 7, 0.9, 11, 1.8],
          'line-dasharray': [3, 2],
          'line-opacity': 0.75,
        },
      },
      {
        id: 'ruhr-muni-line',
        type: 'line',
        source: 'ruhr-municipalities',
        paint: {
          'line-color': borderColor,
          'line-width': compact ? 0.7 : 1,
        },
      },
      {
        id: 'ruhr-muni-hover',
        type: 'line',
        source: 'ruhr-municipalities',
        filter: ['==', ['get', 'id'], latestDataRef.current.hoverId],
        paint: {
          'line-color': selectedColor,
          'line-width': 2,
          'line-opacity': 0.8,
        },
      },
      {
        id: 'ruhr-muni-selected-halo',
        type: 'line',
        source: 'ruhr-municipalities',
        filter: ['==', ['get', 'id'], latestDataRef.current.selectedId ?? ''],
        paint: {
          'line-color': isDark ? 'rgba(15,23,42,0.7)' : 'rgba(255,255,255,0.85)',
          'line-width': 5,
        },
      },
      {
        id: 'ruhr-muni-selected',
        type: 'line',
        source: 'ruhr-municipalities',
        filter: ['==', ['get', 'id'], latestDataRef.current.selectedId ?? ''],
        paint: {
          'line-color': selectedColor,
          'line-width': 2.5,
        },
      },
    ];

    const shouldUseReferenceTiles =
      activeBasemap.overlayTiles &&
      activeBasemap.overlayTiles.length > 0 &&
      activeBasemap.id !== 'esri-light-gray';

    if (shouldUseReferenceTiles) {
      sources['basemap-overlay'] = {
        type: 'raster',
        tiles: activeBasemap.overlayTiles,
        tileSize: activeBasemap.tileSize,
        maxzoom: activeBasemap.maxzoom,
      };
      layers.push({
        id: 'basemap-overlay-layer',
        type: 'raster',
        source: 'basemap-overlay',
        minzoom: 0,
        maxzoom: 22,
        paint: {
          'raster-opacity': activeBasemap.category === 'satellite' ? 0.9 : 0.95,
        },
      });
    }

    return {
      version: 8,
      sources,
      layers,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeBasemap, waterways, compact]);

  // Keep GeoJSON source updated immediately when decade changes without re-creating the whole style
  useEffect(() => {
    if (!isLoaded) return;
    syncDynamicLayers();
  }, [enrichedMunicipalities, selectedId, hover?.id, isLoaded, syncDynamicLayers]);

  // Also re-sync immediately after basemap style switches finish loading
  useEffect(() => {
    const map = mapRef.current?.getMap?.();
    if (!map || !isLoaded) return;
    const onStyleLoad = () => syncDynamicLayers();
    map.on('style.load', onStyleLoad);
    return () => {
      map.off('style.load', onStyleLoad);
    };
  }, [isLoaded, syncDynamicLayers]);

  const fitRuhr = useCallback((duration = 400) => {
    mapRef.current?.fitBounds(RUHR_BOUNDS, {
      padding: compact ? 14 : 26,
      duration,
    });
  }, [compact]);

  const handleLoad = useCallback(() => {
    setIsLoaded(true);
    syncDynamicLayers();
    fitRuhr(0);
  }, [fitRuhr, syncDynamicLayers]);

  const handleMouseMove = useCallback((e: MapLayerMouseEvent) => {
    const feature = e.features?.[0];
    if (!feature || !feature.properties) {
      setHover(null);
      return;
    }
    const p = feature.properties;
    setHover({
      id: String(p.id ?? ''),
      name: String(p.name ?? ''),
      status: Number(p.status ?? 0),
      delta: Number(p.delta ?? 0),
      hasProfile: p.hasProfile === true || p.hasProfile === 'true',
      x: e.point.x,
      y: e.point.y,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHover(null);
  }, []);

  const handleClick = useCallback(
    (e: MapLayerMouseEvent) => {
      const feature = e.features?.[0];
      if (!feature?.properties?.id) return;
      const id = String(feature.properties.id);
      const name = feature.properties.name ? String(feature.properties.name) : undefined;
      onSelect(id, name);
    },
    [onSelect],
  );

  const statusLabel = (s: number) => {
    if (s < 1 || s > 5) return lang === 'de' ? 'Keine Daten' : 'No data';
    return lang === 'de'
      ? STATUS_COLORS[s as Status].label
      : ['very weak', 'weak', 'medium', 'strong', 'very strong'][s - 1];
  };

  const hoveredCity = hover ? byId.get(hover.id) : null;
  const hoveredEntry = hoveredCity ? getEntry(hoveredCity, decade) : null;

  return (
    <div
      ref={containerRef}
      className={`ruhr-atlas-map relative overflow-hidden rounded-lg border border-border/70 bg-muted/40 ${
        compact ? 'h-[260px] sm:h-[290px]' : 'h-[480px] sm:h-[580px]'
      }`}
    >
      <BaseMap
        ref={mapRef}
        initialViewState={{
          longitude: 7.145,
          latitude: 51.518,
          zoom: compact ? 7.6 : 8.5,
        }}
        mapStyle={mapStyle}
        interactiveLayerIds={['ruhr-muni-fill']}
        onLoad={handleLoad}
        onMove={(e) => setZoom(e.viewState.zoom)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        cursor={hover ? 'pointer' : 'grab'}
        attributionControl={false}
        style={{ width: '100%', height: '100%' }}
      >
        {!compact && <ScaleControl position="bottom-left" unit="metric" maxWidth={110} />}

        {visibleMarkers.map((m) => {
          const isSelected = m.id === selectedId;
          if (m.delta === 0 && activeBasemap.id !== 'esri-light-gray') return null;
          return (
            <Marker
              key={m.id}
              longitude={m.lon}
              latitude={m.lat}
              anchor="bottom"
              offset={[0, -14]}
              style={{ zIndex: isSelected ? 20 : 10 }}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(m.id, m.name);
                }}
                title={`${m.name} (${m.entry.status}/5)`}
                className={`flex cursor-pointer items-center gap-0.5 rounded-full px-1.5 py-0.5 shadow-sm backdrop-blur-sm transition-[transform,box-shadow,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-95 ${
                  isSelected
                    ? 'bg-slate-900/90 text-white ring-2 ring-white/90'
                    : 'bg-white/85 text-slate-800 ring-1 ring-slate-900/15 hover:bg-white'
                }`}
              >
                {activeBasemap.id === 'esri-light-gray' && (
                  <span className="max-w-16 truncate text-[9px] font-semibold tracking-normal">
                    {m.name}
                  </span>
                )}
                {m.delta > 0 && (
                  <ArrowUpRight
                    className={`size-2.5 shrink-0 ${isSelected ? 'text-emerald-300' : 'text-emerald-700'}`}
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                )}
                {m.delta < 0 && (
                  <ArrowDownRight
                    className={`size-2.5 shrink-0 ${isSelected ? 'text-rose-300' : 'text-rose-700'}`}
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                )}
              </button>
            </Marker>
          );
        })}
        {symbolMarkers.map(({ city, symbols, longitude, latitude, place }) => {
          const isSelected = city.id === selectedId;
          return (
            <Marker
              key={`${city.id}-${symbols.join('-')}`}
              longitude={longitude}
              latitude={latitude}
              anchor="center"
              style={{ zIndex: isSelected ? 21 : 11 }}
            >
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onSelect(city.id, city.name);
                }}
                title={`${city.name}: ${symbols.map((symbol) => SYMBOL_LABELS[symbol][lang]).join(', ')} — ${place}`}
                aria-label={`${city.name}: ${symbols.map((symbol) => SYMBOL_LABELS[symbol][lang]).join(', ')} bei ${place}`}
                className={`flex min-h-6 cursor-pointer items-center justify-center gap-0.5 rounded-full px-1.5 py-1 shadow-sm backdrop-blur-sm transition-[transform,box-shadow,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-95 ${
                  isSelected
                    ? 'bg-slate-900/90 text-white ring-2 ring-white/90'
                    : 'bg-white/90 text-slate-800 ring-1 ring-slate-900/20 hover:bg-white'
                }`}
              >
                {symbols.map((symbol) => (
                  <AtlasSymbol
                    key={`${city.id}-${symbol}`}
                    symbol={symbol}
                    size={compact ? 10 : 13}
                    color={isSelected ? '#ffffff' : '#1e293b'}
                  />
                ))}
              </button>
            </Marker>
          );
        })}
      </BaseMap>

      {/* Decade badge (top-left) */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 z-10 rounded-md bg-background/90 px-2 py-1 text-xs font-semibold tabular-nums shadow-sm ring-1 ring-border/60 backdrop-blur-sm">
        {decade}er
      </div>

      {/* Zoom / reset controls (top-right) */}
      <div className="absolute right-2.5 top-2.5 z-10 flex flex-col gap-1">
        <button
          type="button"
          onClick={() => mapRef.current?.zoomIn({ duration: 200 })}
          className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md bg-background/95 text-foreground shadow-sm ring-1 ring-border/60 backdrop-blur-sm transition-[transform,background-color] duration-150 hover:bg-accent active:scale-95"
          aria-label={lang === 'de' ? 'Vergrößern' : 'Zoom in'}
        >
          <Plus className="size-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => mapRef.current?.zoomOut({ duration: 200 })}
          className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md bg-background/95 text-foreground shadow-sm ring-1 ring-border/60 backdrop-blur-sm transition-[transform,background-color] duration-150 hover:bg-accent active:scale-95"
          aria-label={lang === 'de' ? 'Verkleinern' : 'Zoom out'}
        >
          <Minus className="size-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => fitRuhr(350)}
          className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md bg-background/95 text-foreground shadow-sm ring-1 ring-border/60 backdrop-blur-sm transition-[transform,background-color] duration-150 hover:bg-accent active:scale-95"
          aria-label={lang === 'de' ? 'Ansicht zurücksetzen' : 'Reset view'}
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Hover tooltip */}
      {hover && (
        <div
          className="pointer-events-none absolute z-20 max-w-[230px] rounded-lg border border-border/70 bg-background/95 px-2.5 py-2 text-xs shadow-lg backdrop-blur-md"
          style={{
            left: Math.min(hover.x + 14, (containerRef.current?.clientWidth ?? 400) - 210),
            top: Math.max(hover.y - 10, 44),
          }}
        >
          <div className="flex items-center justify-between gap-2 font-semibold text-foreground">
            <span className="truncate">{hover.name}</span>
            {hover.hasProfile && (
              <span className="shrink-0 rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-foreground">
                {hover.status}/5
              </span>
            )}
          </div>
          {hover.hasProfile ? (
            <>
              <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <span>{statusLabel(hover.status)}</span>
                {hover.delta !== 0 && (
                  <span
                    className={`inline-flex items-center font-medium ${
                      hover.delta > 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    {hover.delta > 0 ? `↗ +${hover.delta}` : `↘ ${hover.delta}`}
                  </span>
                )}
              </div>
              {hoveredEntry && hoveredEntry.symbols.length > 0 && (
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {hoveredEntry.symbols.map((sym) => (
                    <span
                      key={sym}
                      className="inline-flex items-center gap-1 rounded bg-muted/80 px-1.5 py-0.5 text-[10px] text-foreground/85"
                    >
                      <AtlasSymbol symbol={sym} size={10} />
                      {SYMBOL_LABELS[sym][lang]}
                    </span>
                  ))}
                </div>
              )}
            </>
          ) : (
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {lang === 'de' ? 'Kein Profil verknüpft' : 'No linked profile'}
            </p>
          )}
        </div>
      )}

      {/* Attribution badge (bottom-right) */}
      <div
        className="absolute bottom-1.5 right-2 z-10 rounded bg-background/80 px-1.5 py-0.5 text-[9px] text-muted-foreground backdrop-blur-sm [&_a]:underline [&_a]:underline-offset-2"
        dangerouslySetInnerHTML={{ __html: activeBasemap.attributionHtml }}
      />
    </div>
  );
}
