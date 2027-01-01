'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import { Maximize2 } from 'lucide-react';
import {
  BASEMAPS_BY_ID,
  DEFAULT_BASEMAP_ID,
  resolveTileUrl,
  type BasemapId,
} from '@/lib/maps/basemaps';
import { RUHR_SYMBOL_LOCATIONS } from '@/lib/ruhr-atlas/symbol-locations';
import {
  STATUS_COLORS,
  SYMBOL_LABELS,
  getEntry,
  type CityProfile,
  type Decade,
  type Status,
} from '@/lib/ruhr-atlas/data';
import { AtlasSymbol } from './AtlasSymbols';

type Props = {
  municipalities: FeatureCollection<Geometry, { id: string; name: string }>;
  waterways: FeatureCollection<Geometry, { name?: string; kind?: string }>;
  cities: CityProfile[];
  decade: Decade;
  selectedId: string | null;
  onSelect: (id: string, name?: string) => void;
  onFocusDecade?: (decade: Decade) => void;
  basemap?: BasemapId;
  lang: 'de' | 'en';
};

// Web Mercator projection math for aligning real OSM/Esri raster tiles with the GeoJSON canvas overlay.
// Zoom 8 covers the entire Ruhrgebiet in 4 cached tiles shared across all 10 decade cards.
const TILE_ZOOM = 8;
const WORLD_SIZE = 256 * 2 ** TILE_ZOOM;

function lonToWorldX(lon: number): number {
  return ((lon + 180) / 360) * WORLD_SIZE;
}

function latToWorldY(lat: number): number {
  const rad = (lat * Math.PI) / 180;
  return ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * WORLD_SIZE;
}

function planarCentroid(geometry: Geometry): [number, number] | null {
  const rings =
    geometry.type === 'Polygon'
      ? [geometry.coordinates[0]]
      : geometry.type === 'MultiPolygon'
        ? geometry.coordinates.map((polygon) => polygon[0])
        : [];
  if (!rings.length) return null;

  let bestRing = rings[0];
  let bestArea = -1;
  for (const ring of rings) {
    let area = 0;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      area += ring[j][0] * ring[i][1] - ring[i][0] * ring[j][1];
    }
    const absoluteArea = Math.abs(area);
    if (absoluteArea > bestArea) {
      bestArea = absoluteArea;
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
  return [cx / (3 * areaSum), cy / (3 * areaSum)];
}

const VIEW_MIN_LON = 6.2;
const VIEW_MAX_LON = 8.1;
const VIEW_MIN_LAT = 51.16;
const VIEW_MAX_LAT = 51.88;

const X0 = lonToWorldX(VIEW_MIN_LON);
const X1 = lonToWorldX(VIEW_MAX_LON);
const Y0 = latToWorldY(VIEW_MAX_LAT);
const Y1 = latToWorldY(VIEW_MIN_LAT);
const VIEW_W = X1 - X0;
const VIEW_H = Y1 - Y0;

const TILE_X_MIN = Math.floor(X0 / 256);
const TILE_X_MAX = Math.floor(X1 / 256);
const TILE_Y_MIN = Math.floor(Y0 / 256);
const TILE_Y_MAX = Math.floor(Y1 / 256);

const PRECOMPUTED_TILES: Array<{
  x: number;
  y: number;
  leftPct: string;
  topPct: string;
  widthPct: string;
  heightPct: string;
}> = [];
for (let tx = TILE_X_MIN; tx <= TILE_X_MAX; tx++) {
  for (let ty = TILE_Y_MIN; ty <= TILE_Y_MAX; ty++) {
    PRECOMPUTED_TILES.push({
      x: tx,
      y: ty,
      leftPct: `${((tx * 256 - X0) / VIEW_W) * 100}%`,
      topPct: `${((ty * 256 - Y0) / VIEW_H) * 100}%`,
      widthPct: `${(256 / VIEW_W) * 100}%`,
      heightPct: `${(256 / VIEW_H) * 100}%`,
    });
  }
}

type CompiledMuni = { id: string; name: string; path: Path2D };
type CompiledWater = { isCanal: boolean; path: Path2D };

let cachedMuniSource: FeatureCollection | null = null;
let cachedMuniPaths: CompiledMuni[] = [];
let cachedWaterSource: FeatureCollection | null = null;
let cachedWaterPaths: CompiledWater[] = [];

function addRing(path: Path2D, ring: number[][], close: boolean) {
  if (!ring.length) return;
  for (let i = 0; i < ring.length; i++) {
    const x = lonToWorldX(ring[i][0]) - X0;
    const y = latToWorldY(ring[i][1]) - Y0;
    if (i === 0) path.moveTo(x, y);
    else path.lineTo(x, y);
  }
  if (close) path.closePath();
}

function buildPath2D(geometry: Geometry): Path2D {
  const p = new Path2D();
  if (geometry.type === 'Polygon') {
    geometry.coordinates.forEach((r) => addRing(p, r, true));
  } else if (geometry.type === 'MultiPolygon') {
    geometry.coordinates.forEach((poly) => poly.forEach((r) => addRing(p, r, true)));
  } else if (geometry.type === 'LineString') {
    addRing(p, geometry.coordinates, false);
  } else if (geometry.type === 'MultiLineString') {
    geometry.coordinates.forEach((line) => addRing(p, line, false));
  }
  return p;
}

function getCompiledMunicipalities(fc: FeatureCollection<Geometry, { id: string; name: string }>): CompiledMuni[] {
  if (cachedMuniSource === fc) return cachedMuniPaths;
  cachedMuniSource = fc;
  cachedMuniPaths = fc.features.map((f: Feature<Geometry, { id: string; name: string }>) => ({
    id: String(f.properties?.id ?? ''),
    name: String(f.properties?.name ?? ''),
    path: buildPath2D(f.geometry),
  }));
  return cachedMuniPaths;
}

function getCompiledWaterways(fc: FeatureCollection<Geometry, { name?: string; kind?: string }>): CompiledWater[] {
  if (cachedWaterSource === fc) return cachedWaterPaths;
  cachedWaterSource = fc;
  cachedWaterPaths = fc.features.map((f) => ({
    isCanal: f.properties?.kind === 'canal',
    path: buildPath2D(f.geometry),
  }));
  return cachedWaterPaths;
}

/**
 * High-performance WebGL-free map card for the 10-decade "All Decades" overview grid.
 * Uses cached HTML <img> raster tiles from the active OSM/Esri provider plus a shared
 * Path2D HiDPI <canvas> choropleth overlay for instant 60fps rendering & accurate hit testing.
 */
export default function RuhrAtlasTilePreview({
  municipalities,
  waterways,
  cities,
  decade,
  selectedId,
  onSelect,
  onFocusDecade,
  basemap = DEFAULT_BASEMAP_ID,
  lang,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hovered, setHovered] = useState<{ id: string; name: string } | null>(null);
  const activeBasemap = BASEMAPS_BY_ID[basemap] ?? BASEMAPS_BY_ID[DEFAULT_BASEMAP_ID];
  const byId = useMemo(() => new Map(cities.map((c) => [c.id, c])), [cities]);
  const markerData = useMemo(() => {
    return municipalities.features.flatMap((feature) => {
      const id = String(feature.properties?.id ?? '');
      const city = byId.get(id);
      const point = planarCentroid(feature.geometry);
      if (!city || !point) return [];
      const entry = getEntry(city, decade);
      const left = ((lonToWorldX(point[0]) - X0) / VIEW_W) * 100;
      const top = ((latToWorldY(point[1]) - Y0) / VIEW_H) * 100;
      const locatedSymbols = entry.symbols.flatMap((symbol) => {
        const location = RUHR_SYMBOL_LOCATIONS[id]?.[symbol];
        if (!location) return [];
        return [
          {
            symbol,
            place: location.place,
            left: ((lonToWorldX(location.longitude) - X0) / VIEW_W) * 100,
            top: ((latToWorldY(location.latitude) - Y0) / VIEW_H) * 100,
          },
        ];
      });
      return [
        {
          id,
          name: city.name,
          entry,
          left,
          top,
          locatedSymbols,
          citySymbols: entry.symbols.filter(
            (symbol) => !RUHR_SYMBOL_LOCATIONS[id]?.[symbol],
          ),
        },
      ];
    });
  }, [municipalities, byId, decade]);

  const muniPaths = useMemo(() => getCompiledMunicipalities(municipalities), [municipalities]);
  const waterPaths = useMemo(() => getCompiledWaterways(waterways), [waterways]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth || 420;
    const height = Math.round((width * VIEW_H) / VIEW_W);
    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sx = canvas.width / VIEW_W;
    const sy = canvas.height / VIEW_H;
    ctx.setTransform(sx, 0, 0, sy, 0, 0);
    ctx.clearRect(0, 0, VIEW_W, VIEW_H);

    const isDark = activeBasemap.isDark;
    const fillOpacity =
      activeBasemap.category === 'satellite'
        ? 0.5
        : activeBasemap.category === 'data'
          ? 0.62
          : 0.54;
    const borderColor = isDark ? 'rgba(255,255,255,0.48)' : 'rgba(51,65,85,0.55)';
    const selectedColor = isDark ? '#ffffff' : '#0f172a';
    const riverColor = isDark ? '#60a5fa' : '#2563eb';
    const unit = VIEW_W / width;

    // 1. Municipality fills
    ctx.globalAlpha = fillOpacity;
    for (const m of muniPaths) {
      const city = byId.get(m.id);
      const entry = city ? getEntry(city, decade) : null;
      ctx.fillStyle = entry ? STATUS_COLORS[entry.status as Status].fill : '#cbd5e1';
      ctx.fill(m.path, 'evenodd');
    }

    // 2. Waterways
    ctx.globalAlpha = 0.8;
    ctx.strokeStyle = riverColor;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const w of waterPaths) {
      ctx.lineWidth = (w.isCanal ? 0.9 : 1.5) * unit;
      ctx.setLineDash(w.isCanal ? [3 * unit, 2 * unit] : []);
      ctx.stroke(w.path);
    }
    ctx.setLineDash([]);

    // 3. Borders
    ctx.globalAlpha = 1;
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 0.75 * unit;
    for (const m of muniPaths) {
      ctx.stroke(m.path);
    }

    // 4. Hover highlight
    if (hovered) {
      const hm = muniPaths.find((m) => m.id === hovered.id);
      if (hm) {
        ctx.strokeStyle = selectedColor;
        ctx.lineWidth = 1.6 * unit;
        ctx.stroke(hm.path);
      }
    }

    // 5. Selected municipality highlight
    if (selectedId) {
      const sm = muniPaths.find((m) => m.id === selectedId);
      if (sm) {
        ctx.strokeStyle = isDark ? 'rgba(15,23,42,0.65)' : 'rgba(255,255,255,0.85)';
        ctx.lineWidth = 4 * unit;
        ctx.stroke(sm.path);
        ctx.strokeStyle = selectedColor;
        ctx.lineWidth = 2.1 * unit;
        ctx.stroke(sm.path);
      }
    }
  }, [muniPaths, waterPaths, byId, decade, selectedId, hovered, activeBasemap]);

  function hitTest(clientX: number, clientY: number): CompiledMuni | null {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    const rect = canvas.getBoundingClientRect();
    const wx = ((clientX - rect.left) / rect.width) * VIEW_W;
    const wy = ((clientY - rect.top) / rect.height) * VIEW_H;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    for (let i = muniPaths.length - 1; i >= 0; i--) {
      if (ctx.isPointInPath(muniPaths[i].path, wx, wy, 'evenodd')) {
        return muniPaths[i];
      }
    }
    return null;
  }

  const tileTemplate = activeBasemap.tiles[0];
  const overlayTemplate = activeBasemap.overlayTiles?.[0];

  return (
    <div
      className="group relative overflow-hidden rounded-lg border border-border/70"
      style={{
        backgroundColor: activeBasemap.backgroundColor,
        aspectRatio: `${VIEW_W} / ${VIEW_H}`,
      }}
    >
      {/* Cached base raster tiles */}
      {PRECOMPUTED_TILES.map((t) => (
        <img
          key={`base-${tileTemplate}-${t.x}-${t.y}`}
          src={resolveTileUrl(tileTemplate, TILE_ZOOM, t.x, t.y)}
          alt=""
          draggable={false}
          aria-hidden="true"
          className="pointer-events-none absolute select-none"
          style={{
            left: t.leftPct,
            top: t.topPct,
            width: t.widthPct,
            height: t.heightPct,
          }}
        />
      ))}

      {/* Fast HiDPI Canvas choropleth + waterways overlay with Path2D hit-testing */}
      <canvas
        ref={canvasRef}
        aria-label={`Ruhrgebiet ${decade}er`}
        role="img"
        className="absolute inset-0 h-full w-full cursor-pointer select-none"
        onMouseMove={(e) => {
          const hit = hitTest(e.clientX, e.clientY);
          setHovered(hit ? { id: hit.id, name: hit.name } : null);
        }}
        onMouseLeave={() => setHovered(null)}
        onClick={(e) => {
          const hit = hitTest(e.clientX, e.clientY);
          if (hit) onSelect(hit.id, hit.name);
        }}
      />

      {/* Reference labels on top of choropleth for Esri Gray & Satellite */}
      {overlayTemplate &&
        activeBasemap.id !== 'esri-light-gray' &&
        PRECOMPUTED_TILES.map((t) => (
          <img
            key={`ov-${overlayTemplate}-${t.x}-${t.y}`}
            src={resolveTileUrl(overlayTemplate, TILE_ZOOM, t.x, t.y)}
            alt=""
            draggable={false}
            aria-hidden="true"
            className="pointer-events-none absolute select-none opacity-90"
            style={{
              left: t.leftPct,
              top: t.topPct,
              width: t.widthPct,
              height: t.heightPct,
            }}
          />
        ))}

      {/* All city symbols stay visible in decade previews. */}
      <div className="pointer-events-none absolute inset-0 z-[2]">
        {markerData.map((marker) => {
          if (activeBasemap.id !== 'esri-light-gray') return null;
          return (
            <button
              key={marker.id}
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              className={`pointer-events-auto absolute flex items-center rounded-full px-1 py-0.5 text-[7px] font-semibold tracking-normal text-slate-800 shadow-sm ring-1 ring-slate-900/15 backdrop-blur-sm ${
                marker.id === selectedId ? 'bg-slate-900/90 text-white ring-2 ring-white/90' : 'bg-white/85'
              }`}
              style={{
                left: `${marker.left}%`,
                top: `${marker.top}%`,
                transform: 'translate(-50%, calc(-100% - 3px))',
              }}
              onClick={(event) => {
                event.stopPropagation();
                onSelect(marker.id, marker.name);
              }}
            >
              <span className="max-w-12 truncate">{marker.name}</span>
            </button>
          );
        })}
        {markerData.flatMap((marker) =>
          marker.citySymbols.length === 0
            ? []
            : [
                <button
                  key={`${marker.id}-city-symbols`}
                  type="button"
                  tabIndex={-1}
                  aria-hidden="true"
                  title={`${marker.name}: ${marker.citySymbols.map((symbol) => SYMBOL_LABELS[symbol][lang]).join(', ')} (Stadtgebiet, kein Einzelstandort hinterlegt)`}
                  className={`pointer-events-auto absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-0.5 rounded-full px-1 py-0.5 shadow-sm ring-1 ring-slate-900/20 ${
                    marker.id === selectedId ? 'bg-slate-900/90 text-white ring-2 ring-white/90' : 'bg-white/90 text-slate-800'
                  }`}
                  style={{ left: `${marker.left}%`, top: `${marker.top}%` }}
                  onClick={(event) => {
                    event.stopPropagation();
                    onSelect(marker.id, marker.name);
                  }}
                >
                  {marker.citySymbols.map((symbol) => (
                    <AtlasSymbol
                      key={`${marker.id}-${symbol}`}
                      symbol={symbol}
                      size={8}
                      color={marker.id === selectedId ? '#ffffff' : '#1e293b'}
                    />
                  ))}
                </button>,
              ],
        )}
        {markerData.flatMap((marker) =>
          marker.locatedSymbols.map(({ symbol, place, left, top }) => (
            <button
              key={`${marker.id}-${symbol}`}
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              title={`${marker.name}: ${place}`}
              className={`pointer-events-auto absolute flex size-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full shadow-sm ring-1 ring-slate-900/20 ${
                marker.id === selectedId ? 'bg-slate-900/90 text-white ring-2 ring-white/90' : 'bg-white/90 text-slate-800'
              }`}
              style={{ left: `${left}%`, top: `${top}%` }}
              onClick={(event) => {
                event.stopPropagation();
                onSelect(marker.id, marker.name);
              }}
            >
              <AtlasSymbol
                symbol={symbol}
                size={11}
                color={marker.id === selectedId ? '#ffffff' : '#1e293b'}
              />
            </button>
          )),
        )}
      </div>

      {/* Top-left decade badge */}
      <div className="pointer-events-none absolute left-2 top-2 rounded-md bg-background/95 px-2 py-0.5 text-[11px] font-semibold tabular-nums shadow-sm ring-1 ring-border/60">
        {decade}er
      </div>

      {/* Hovered city name */}
      {hovered && (
        <div className="pointer-events-none absolute bottom-2 left-2 rounded-md bg-background/95 px-2 py-0.5 text-[10px] font-medium shadow-sm ring-1 ring-border/60">
          {hovered.name}
        </div>
      )}

      {/* Expand into Single view */}
      {onFocusDecade && (
        <button
          type="button"
          onClick={() => onFocusDecade(decade)}
          title={lang === 'de' ? `${decade}er öffnen` : `Open ${decade}s`}
          aria-label={lang === 'de' ? `${decade}er öffnen` : `Open ${decade}s`}
          className="absolute right-2 top-2 inline-flex size-7 cursor-pointer items-center justify-center rounded-md bg-background/95 text-foreground shadow-sm ring-1 ring-border/60 transition-[transform,background-color] duration-150 hover:bg-accent active:scale-95"
        >
          <Maximize2 className="size-3.5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
