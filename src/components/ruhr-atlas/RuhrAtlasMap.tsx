"use client";

import { useMemo, useRef, useState } from "react";
import { geoMercator, geoPath } from "d3-geo";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import { ArrowDownRight, ArrowUpRight, Plus, Minus, RotateCcw } from "lucide-react";
import {
  STATUS_COLORS,
  getEntry,
  statusDelta,
  type CityProfile,
  type Decade,
  type Status,
} from "@/lib/ruhr-atlas/data";
import { AtlasSymbol } from "./AtlasSymbols";

type Props = {
  municipalities: FeatureCollection<Geometry, { id: string; name: string }>;
  waterways: FeatureCollection<Geometry, { name?: string; kind?: string }>;
  cities: CityProfile[];
  decade: Decade;
  selectedId: string | null;
  onSelect: (id: string) => void;
  lang: "de" | "en";
  compact?: boolean;
};

export default function RuhrAtlasMap({
  municipalities,
  waterways,
  cities,
  decade,
  selectedId,
  onSelect,
  compact = false,
}: Props) {
  const width = 920;
  const height = 760;
  const padding = 24;
  const [transform, setTransform] = useState({ x: 0, y: 0, k: 1 });
  const drag = useRef<{ x: number; y: number; tx: number; ty: number } | null>(null);
  const moved = useRef(false);

  const byId = useMemo(() => new Map(cities.map((c) => [c.id, c])), [cities]);

  const projection = useMemo(() => {
    return geoMercator().fitExtent(
      [
        [padding, padding],
        [width - padding, height - padding],
      ],
      municipalities as unknown as FeatureCollection,
    );
  }, [municipalities]);

  const path = useMemo(() => geoPath(projection), [projection]);

  const cityPoints = useMemo(() => {
    return municipalities.features
      .map((f) => {
        const id = String((f.properties as { id?: string })?.id ?? "");
        const name = String((f.properties as { name?: string })?.name ?? "");
        const centroid = path.centroid(f as Feature);
        if (!Number.isFinite(centroid[0]) || !Number.isFinite(centroid[1])) return null;
        return { id, name, x: centroid[0], y: centroid[1] };
      })
      .filter(Boolean) as Array<{ id: string; name: string; x: number; y: number }>;
  }, [municipalities, path]);

  const labels = useMemo(() => {
    const placed: Array<{ x: number; y: number; w: number; h: number }> = [];
    const items = [...cityPoints].sort((a, b) => a.y - b.y || a.x - b.x);
    const out: Array<{ id: string; name: string; x: number; y: number; anchor: "start" | "middle" }> = [];
    for (const p of items) {
      const short = p.name.replace(" (Niederrhein)", "").replace(" an der Ruhr", " a.d.R.").replace(" am See", "");
      const w = Math.max(28, short.length * 4.2);
      const h = 10;
      let x = p.x + 4;
      let y = p.y - 6;
      let anchor: "start" | "middle" = "start";
      let tries = 0;
      const collides = (bx: number, by: number) =>
        placed.some((r) => bx < r.x + r.w && bx + w > r.x && by - h < r.y && by > r.y - r.h);
      while (collides(x, y) && tries < 10) {
        y -= 9;
        if (tries === 4) {
          x = p.x - w / 2;
          anchor = "middle";
          y = p.y - 6;
        }
        if (tries === 7) {
          y = p.y + 12;
        }
        tries++;
      }
      placed.push({ x, y, w, h });
      out.push({ id: p.id, name: short, x, y, anchor });
    }
    return out;
  }, [cityPoints]);

  function clampTransform(t: { x: number; y: number; k: number }) {
    const k = t.k;
    const minX = width - width * k;
    const minY = height - height * k;
    return { k, x: Math.min(0, Math.max(minX, t.x)), y: Math.min(0, Math.max(minY, t.y)) };
  }

  function zoom(factor: number) {
    setTransform((t) => {
      const k = Math.min(6, Math.max(1, t.k * factor));
      const cx = width / 2;
      const cy = height / 2;
      const x = cx - ((cx - t.x) * k) / t.k;
      const y = cy - ((cy - t.y) * k) / t.k;
      return clampTransform({ x, y, k });
    });
  }

  function reset() {
    setTransform({ x: 0, y: 0, k: 1 });
  }

  function onPointerDown(e: React.PointerEvent<SVGSVGElement>) {
    if (e.button !== 0) return;
    moved.current = false;
    drag.current = { x: e.clientX, y: e.clientY, tx: transform.x, ty: transform.y };
    (e.currentTarget as SVGSVGElement).setPointerCapture(e.pointerId);
  }
  function onPointerMove(e: React.PointerEvent<SVGSVGElement>) {
    const d = drag.current;
    if (!d) return;
    const dxPx = e.clientX - d.x;
    const dyPx = e.clientY - d.y;
    if (Math.abs(dxPx) > 3 || Math.abs(dyPx) > 3) moved.current = true;
    const rect = (e.currentTarget as SVGSVGElement).getBoundingClientRect();
    const dx = (dxPx / rect.width) * width;
    const dy = (dyPx / rect.height) * height;
    setTransform((t) => clampTransform({ ...t, x: d.tx + dx, y: d.ty + dy }));
  }
  function onPointerUp() {
    drag.current = null;
  }

  const scaleKm = 10;
  const center = projection([7.2, 51.5]);
  const east = projection([7.2 + scaleKm / (111.32 * Math.cos((51.5 * Math.PI) / 180)), 51.5]);
  const scalePx = center && east ? Math.abs(east[0] - center[0]) : 60;

  const borderPath = useMemo(() => path(municipalities as FeatureCollection) || undefined, [path, municipalities]);

  const waterLabelPoints = useMemo(() => {
    const wanted = ["Rhein", "Ruhr", "Emscher", "Lippe", "Rhein-Herne-Kanal"];
    const result: Array<{ name: string; x: number; y: number; rotate: number }> = [];
    for (const name of wanted) {
      const feats = waterways.features.filter((f) => (f.properties as { name?: string })?.name === name);
      if (!feats.length) continue;
      const f = feats[Math.floor(feats.length / 2)];
      const geom = f.geometry as unknown as { type: string; coordinates?: number[][] };
      if (!geom || geom.type !== "LineString" || !geom.coordinates || geom.coordinates.length < 2) continue;
      const coords = geom.coordinates;
      const mid = coords[Math.floor(coords.length / 2)];
      const p = projection(mid as [number, number]);
      if (!p) continue;
      const next = coords[Math.min(coords.length - 1, Math.floor(coords.length / 2) + 3)] || mid;
      const p2 = projection(next as [number, number]);
      let angle = 0;
      if (p2) angle = (Math.atan2(p2[1] - p[1], p2[0] - p[0]) * 180) / Math.PI;
      if (angle > 80) angle -= 180;
      if (angle < -80) angle += 180;
      result.push({ name, x: p[0], y: p[1], rotate: angle });
    }
    return result;
  }, [waterways, projection]);

  return (
    <div className="relative overflow-hidden rounded-lg bg-[#eef3f7] ring-1 ring-border/60 dark:bg-[#171a1c]">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="block h-auto w-full touch-none select-none"
        role="img"
        aria-label="Ruhrgebiet"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        <defs>
          <style>{".ruhr-label{font-family:var(--font-sans),ui-sans-serif,system-ui,sans-serif;fill:#1f2a33}.dark .ruhr-label{fill:#d7e0e7}"}</style>
        </defs>
        <rect x={0} y={0} width={width} height={height} fill="transparent" />
        <g transform={`translate(${transform.x} ${transform.y}) scale(${transform.k})`}>
          {borderPath && <path d={borderPath} fill="#eef4ea" stroke="none" />}
          {municipalities.features.map((f) => {
            const id = String((f.properties as { id?: string })?.id ?? "");
            const city = byId.get(id);
            const entry = city ? getEntry(city, decade) : null;
            const fill = entry ? STATUS_COLORS[entry.status as Status].fill : "#e5e7eb";
            const isSelected = id === selectedId;
            const d = path(f as Feature);
            if (!d) return null;
            return (
              <path
                key={id}
                d={d}
                fill={fill}
                stroke={isSelected ? "#0f172a" : "#647481"}
                strokeWidth={(isSelected ? 2.2 : 0.9) / transform.k}
                className="cursor-pointer transition-opacity duration-150 hover:opacity-90"
                onClick={() => { if (!moved.current) onSelect(id); }}
              >
                <title>{(f.properties as { name?: string })?.name}</title>
              </path>
            );
          })}

          {waterways.features.map((f, i) => {
            const kind = (f.properties as { kind?: string })?.kind;
            const isCanal = kind === "canal";
            const d = path(f as Feature);
            if (!d) return null;
            return (
              <path
                key={i}
                d={d}
                fill="none"
                stroke={isCanal ? "#6baed6" : "#4a90c8"}
                strokeWidth={(isCanal ? 1.1 : 1.8) / Math.max(1, transform.k * 0.85)}
                strokeDasharray={isCanal ? `${4 / transform.k} ${2.5 / transform.k}` : undefined}
                strokeLinecap="round"
                opacity={0.95}
                pointerEvents="none"
              />
            );
          })}

          {cityPoints.map((p) => {
            const city = byId.get(p.id);
            if (!city) return null;
            const entry = getEntry(city, decade);
            const delta = statusDelta(city, decade);
            const syms = entry.symbols.slice(0, compact ? 2 : 3);
            const iconY = p.y + 4;
            const iconStartX = p.x - (syms.length * 14) / 2;
            return (
              <g key={`icons-${p.id}`} pointerEvents="none">
                {syms.map((sym, idx) => (
                  <g key={`${p.id}-${sym}-${idx}`} transform={`translate(${iconStartX + idx * 14}, ${iconY})`}>
                    <AtlasSymbol symbol={sym} size={12} color="#334155" />
                  </g>
                ))}
                {delta !== 0 && (
                  <g transform={`translate(${p.x + syms.length * 7 + 4}, ${p.y - 2})`}>
                    {delta > 0 ? (
                      <ArrowUpRight x={-6} y={-6} width={11} height={11} color="#166534" strokeWidth={2.2} />
                    ) : (
                      <ArrowDownRight x={-6} y={-6} width={11} height={11} color="#991b1b" strokeWidth={2.2} />
                    )}
                  </g>
                )}
              </g>
            );
          })}

          {labels.map((l) => (
            <text
              key={l.id}
              x={l.x}
              y={l.y}
              textAnchor={l.anchor}
              fontSize={7.5}
              className="ruhr-label"
              style={{ paintOrder: "stroke", stroke: "rgba(247,248,246,0.95)", strokeWidth: 2.5, strokeLinejoin: "round" }}
              pointerEvents="none"
            >
              {l.name}
            </text>
          ))}

          {waterLabelPoints.map((w) => (
            <text
              key={w.name}
              x={w.x}
              y={w.y}
              fontSize={8}
              fill="#3b7fb6"
              fontStyle="italic"
              transform={`rotate(${w.rotate}, ${w.x}, ${w.y})`}
              style={{ paintOrder: "stroke", stroke: "rgba(247,248,246,0.9)", strokeWidth: 2 }}
              pointerEvents="none"
            >
              {w.name}
            </text>
          ))}
        </g>

        <g transform={`translate(${width - 130}, ${height - 28})`}>
          <line x1={0} y1={0} x2={scalePx} y2={0} stroke="currentColor" strokeWidth={1} />
          <line x1={0} y1={-4} x2={0} y2={4} stroke="currentColor" strokeWidth={1} />
          <line x1={scalePx} y1={-4} x2={scalePx} y2={4} stroke="currentColor" strokeWidth={1} />
          <text x={scalePx / 2} y={-6} textAnchor="middle" fontSize={9} className="fill-foreground">
            {scaleKm} km
          </text>
        </g>
        <g transform={`translate(18, ${height - 18})`}>
          <text fontSize={9} className="fill-muted-foreground">N</text>
          <path d="M3 -28 L6 -18 L3 -21 L0 -18 Z" fill="currentColor" className="text-foreground" />
        </g>
      </svg>

      <div className="absolute right-2 top-2 flex flex-col gap-1">
        <button type="button" onClick={() => zoom(1.2)} className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-background/90 shadow-sm ring-1 ring-border/60 hover:bg-accent" aria-label="Zoom in"><Plus className="size-4" /></button>
        <button type="button" onClick={() => zoom(0.83)} className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-background/90 shadow-sm ring-1 ring-border/60 hover:bg-accent" aria-label="Zoom out"><Minus className="size-4" /></button>
        <button type="button" onClick={reset} className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-background/90 shadow-sm ring-1 ring-border/60 hover:bg-accent" aria-label="Reset"><RotateCcw className="size-3.5" /></button>
      </div>

      <div className="absolute left-2 top-2 rounded-md bg-background/90 px-2 py-1 text-[11px] font-medium shadow-sm ring-1 ring-border/60">
        {decade}er
      </div>
    </div>
  );
}
