"use client";

import dynamic from "next/dynamic";
import { useCallback, useMemo, useState } from "react";
import type { FeatureCollection, Geometry } from "geojson";
import municipalitiesData from "@/lib/ruhr-atlas/municipalities.json";
import waterwaysData from "@/lib/ruhr-atlas/waterways.json";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BasemapSwitcher } from "@/components/maps/BasemapSwitcher";
import { DEFAULT_BASEMAP_ID, type BasemapId } from "@/lib/maps/basemaps";
import RuhrAtlasTilePreview from "./RuhrAtlasTilePreview";
import { AtlasSymbol } from "./AtlasSymbols";
import {
  RUHR_CITIES,
  RUHR_DECADES,
  STATUS_COLORS,
  SYMBOL_LABELS,
  getEntry,
  overallDelta,
  type Decade,
  type Status,
} from "@/lib/ruhr-atlas/data";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const RuhrAtlasMap = dynamic(() => import("./RuhrAtlasMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[480px] w-full items-center justify-center rounded-lg border border-border/70 bg-muted/40 sm:h-[580px]">
      <div className="size-6 animate-spin rounded-full border-2 border-muted-foreground/30 border-t-foreground/70" />
    </div>
  ),
});

type Dict = {
  title: string; subtitle: string; decade: string; allDecades: string; single: string; compare: string; focus: string;
  prev: string; next: string; zoomIn: string; zoomOut: string; reset: string; legend: string; status: string; statusNote: string;
  symbols: string; selectedCity: string; noCity: string; trajectory: string; decadeTexts: string; risers: string; fallers: string;
  uncertain: string; estimate: string; sources: string; sourceGeo: string; sourceWater: string; sourceHistory: string; compareHint: string;
  show: string; of: string; rank: string; city: string; change: string;
};

type Muni = FeatureCollection<Geometry, { id: string; name: string }>;
type Water = FeatureCollection<Geometry, { name?: string; kind?: string }>;

const municipalities = municipalitiesData as unknown as Muni;
const waterways = waterwaysData as unknown as Water;

export default function RuhrAtlas({ lang, t }: { lang: "de" | "en"; t: Dict }) {
  const [decade, setDecade] = useState<Decade>(1960);
  const [selectedId, setSelectedId] = useState<string | null>("05914000");
  const [selectedFallbackName, setSelectedFallbackName] = useState<string | null>(null);
  const [mode, setMode] = useState<"single" | "compare" | "all">("single");
  const [compareDecades, setCompareDecades] = useState<Decade[]>([1930, 1960, 1990, 2020]);
  const [basemap, setBasemap] = useState<BasemapId>(DEFAULT_BASEMAP_ID);

  const selected = useMemo(() => RUHR_CITIES.find((c) => c.id === selectedId) ?? null, [selectedId]);
  const isCitySelected = selectedId !== null;

  const handleSelectCity = useCallback((id: string, name?: string) => {
    if (selectedId === id) {
      setSelectedId(null);
      setSelectedFallbackName(null);
      return;
    }
    setSelectedId(id);
    setSelectedFallbackName(name ?? null);
  }, [selectedId]);

  const handleFocusDecade = useCallback((d: Decade) => {
    setDecade(d);
    setMode("single");
  }, []);

  const movers = useMemo(() => {
    const rows = RUHR_CITIES.map((c) => ({ city: c, delta: overallDelta(c, 1930, 2020), from: getEntry(c, 1930).status, to: getEntry(c, 2020).status }));
    const risers = [...rows].sort((a, b) => b.delta - a.delta || b.to - a.to || a.city.name.localeCompare(b.city.name)).slice(0, 6);
    const fallers = [...rows].sort((a, b) => a.delta - b.delta || a.to - b.to || a.city.name.localeCompare(b.city.name)).slice(0, 6);
    return { risers, fallers };
  }, []);

  function toggleCompare(d: Decade) {
    setCompareDecades((prev) => {
      if (prev.includes(d)) return prev.length === 1 ? prev : prev.filter((x) => x !== d);
      if (prev.length >= 4) return [...prev.slice(1), d].sort((a, b) => a - b);
      return [...prev, d].sort((a, b) => a - b);
    });
  }

  function step(dir: -1 | 1) {
    const idx = RUHR_DECADES.indexOf(decade);
    const next = RUHR_DECADES[Math.min(RUHR_DECADES.length - 1, Math.max(0, idx + dir))];
    setDecade(next);
  }

  const chartData = selected
    ? selected.entries.map((e) => ({ decade: `${e.decade}er`, status: e.status }))
    : [];

  const statusLabel = (s: number) => (lang === "de" ? STATUS_COLORS[s as Status].label : ["very weak", "weak", "medium", "strong", "very strong"][s - 1]);

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Tabs value={mode} onValueChange={(v) => setMode(v as "single" | "compare" | "all")}>
            <TabsList>
              <TabsTrigger value="single">{t.single}</TabsTrigger>
              <TabsTrigger value="compare">{t.compare}</TabsTrigger>
              <TabsTrigger value="all">{t.allDecades}</TabsTrigger>
            </TabsList>
          </Tabs>

          <BasemapSwitcher
            value={basemap}
            onChange={setBasemap}
            lang={lang}
            align="end"
          />
        </div>

        {mode === "single" && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-muted-foreground">{t.decade}</span>
            <div className="flex items-center gap-1">
              <Button variant="outline" size="icon" className="size-8" onClick={() => step(-1)} aria-label={t.prev}>
                <ChevronLeft className="size-4" />
              </Button>
              <div className="min-w-20 text-center text-sm font-medium tabular-nums">{decade}er</div>
              <Button variant="outline" size="icon" className="size-8" onClick={() => step(1)} aria-label={t.next}>
                <ChevronRight className="size-4" />
              </Button>
            </div>
            <span className="text-xs text-muted-foreground">{lang === "de" ? "oder auswählen:" : "or pick:"}</span>
            <div className="flex flex-wrap gap-1">
              {RUHR_DECADES.map((d) => (
                <Button key={d} variant={decade === d ? "secondary" : "ghost"} size="sm" className="h-8 px-2 text-xs tabular-nums" onClick={() => setDecade(d)}>
                  {d}er
                </Button>
              ))}
            </div>
          </div>
        )}

        {mode === "compare" && (
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-muted-foreground">{t.compareHint}</span>
              <span className="text-xs text-muted-foreground tabular-nums">({compareDecades.length}/4)</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {RUHR_DECADES.map((d) => {
                const active = compareDecades.includes(d);
                return (
                  <Button key={d} variant={active ? "secondary" : "outline"} size="sm" className="h-8 px-2.5 text-xs tabular-nums" onClick={() => toggleCompare(d)}>
                    {d}er
                  </Button>
                );
              })}
            </div>
          </div>
        )}

        {mode === "all" && (
          <p className="text-sm text-muted-foreground">{lang === "de" ? "Alle zehn Jahrzehnte im Überblick (scrollen zum Vergleichen oder über das Symbol in die Einzelansicht wechseln)." : "All ten decades at a glance (scroll to compare or use the expand icon to open single view)."}</p>
        )}
      </div>

      <div className="ruhr-atlas-layout grid gap-4" data-open={isCitySelected}>
        <div className="mx-auto min-w-0 w-full max-w-[900px] space-y-4">
          {mode === "all" ? (
            <div className="grid gap-3 md:grid-cols-2">
              {RUHR_DECADES.map((d) => (
                <RuhrAtlasTilePreview
                  key={d}
                  municipalities={municipalities}
                  waterways={waterways}
                  cities={RUHR_CITIES}
                  decade={d}
                  selectedId={selectedId}
                  onSelect={handleSelectCity}
                  onFocusDecade={handleFocusDecade}
                  basemap={basemap}
                  lang={lang}
                />
              ))}
            </div>
          ) : mode === "compare" ? (
            <div className="grid gap-3 md:grid-cols-2">
              {compareDecades.map((d) => (
                <RuhrAtlasMap
                  key={d}
                  municipalities={municipalities}
                  waterways={waterways}
                  cities={RUHR_CITIES}
                  decade={d}
                  selectedId={selectedId}
                  onSelect={handleSelectCity}
                  basemap={basemap}
                  lang={lang}
                  compact
                />
              ))}
            </div>
          ) : (
            <RuhrAtlasMap
              municipalities={municipalities}
              waterways={waterways}
              cities={RUHR_CITIES}
              decade={decade}
              selectedId={selectedId}
              onSelect={handleSelectCity}
              basemap={basemap}
              lang={lang}
            />
          )}

          <Card className="ring-foreground/5">
            <CardHeader>
              <CardTitle className="text-base">{t.legend}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="mb-1.5 text-xs font-medium text-muted-foreground">{t.status} <span className="font-normal">({t.estimate})</span></p>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                  {([1, 2, 3, 4, 5] as Status[]).map((s) => (
                    <div key={s} className="flex items-center gap-2 text-xs">
                      <span className="inline-block size-3.5 rounded-[3px]" style={{ backgroundColor: STATUS_COLORS[s].fill }} />
                      <span>{s} – {statusLabel(s)}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-1.5 text-xs font-medium text-muted-foreground">{t.symbols}</p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 sm:grid-cols-3 lg:grid-cols-4">
                  {(Object.keys(SYMBOL_LABELS) as Array<keyof typeof SYMBOL_LABELS>).map((k) => (
                    <div key={k} className="flex items-center gap-2 text-xs text-foreground/90">
                      <AtlasSymbol symbol={k} size={16} className="shrink-0 text-foreground/80" />
                      <span className="leading-tight">{SYMBOL_LABELS[k][lang]}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1"><span className="font-semibold text-green-700">↗</span> {lang === "de" ? "Aufstieg zum Vorjahrzehnt" : "Rise vs. previous decade"}</span>
                <span className="inline-flex items-center gap-1"><span className="font-semibold text-red-700">↘</span> {lang === "de" ? "Abstieg zum Vorjahrzehnt" : "Decline vs. previous decade"}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div
          className="ruhr-atlas-details min-w-0 space-y-4 overflow-hidden"
          data-open={isCitySelected}
          aria-hidden={!isCitySelected}
          inert={!isCitySelected}
        >
          <Card className="ring-foreground/5">
            <CardHeader>
              <CardTitle className="text-base">
                {t.selectedCity}
                {selected
                  ? `: ${selected.name}`
                  : selectedFallbackName
                    ? `: ${selectedFallbackName}`
                    : ""}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {!selected ? (
                <p className="text-sm text-muted-foreground">
                  {selectedFallbackName
                    ? lang === "de"
                      ? `Für „${selectedFallbackName}“ ist im Datensatz aktuell kein Verlaufsprofil verknüpft.`
                      : `No historical profile is currently linked for "${selectedFallbackName}".`
                    : t.noCity}
                </p>
              ) : (
                <div className="space-y-4">
                  <div>
                    <p className="mb-1.5 text-xs font-medium text-muted-foreground">{t.trajectory}</p>
                    <div className="h-44 w-full min-w-0">
                      <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={176}>
                        <LineChart data={chartData} margin={{ top: 8, right: 10, left: -20, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                          <XAxis dataKey="decade" tick={{ fontSize: 11 }} interval={0} angle={-25} textAnchor="end" height={45} />
                          <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tick={{ fontSize: 11 }} />
                          <Tooltip
                            formatter={(value) => [`${value} / 5`, t.status]}
                            labelFormatter={(l) => String(l)}
                            contentStyle={{
                              borderRadius: 10,
                              border: "1px solid oklch(0.922 0 0)",
                              boxShadow: "0 8px 24px rgba(15,23,42,0.12)",
                              backgroundColor: "oklch(1 0 0 / 96%)",
                            }}
                          />
                          <Line type="monotone" dataKey="status" stroke="#1f5f99" strokeWidth={2.5} dot={{ r: 3, fill: "#1f5f99" }} activeDot={{ r: 5 }} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      {lang === "de" ? "Höher = stärkeres Ansehen/Wohlstand (Einschätzung). Der Abstieg z. B. Hagens ist im Kurvenverlauf sichtbar." : "Higher = stronger reputation/prosperity (assessment). Hagen's decline is visible in the trajectory."}
                    </p>
                  </div>

                  <div>
                    <p className="mb-1.5 text-xs font-medium text-muted-foreground">{t.decadeTexts}</p>
                    <div className="max-h-72 space-y-1.5 overflow-auto pr-1">
                      {selected.entries.map((e) => {
                        const active = e.decade === decade;
                        return (
                          <button
                            type="button"
                            key={e.decade}
                            onClick={() => setDecade(e.decade)}
                            className={`w-full rounded-md border-l-2 px-2.5 py-2 text-left transition-colors ${
                              active
                                ? "border-l-primary bg-primary/8 ring-1 ring-inset ring-primary/30"
                                : "border-l-transparent bg-muted/25 hover:bg-muted/45"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold">{e.decade}er</span>
                              <span className="flex items-center gap-2">
                                {e.uncertain && <span className="text-[10px] text-amber-700 dark:text-amber-400">{t.uncertain}</span>}
                                <span className="inline-flex items-center rounded bg-background/70 px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground">{e.status}/5</span>
                              </span>
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{e.text}</p>
                            <div className="mt-1.5 flex flex-wrap gap-1.5">
                              {e.symbols.map((s) => (
                                <span key={s} className="inline-flex items-center gap-1 rounded-md bg-background/70 px-1.5 py-0.5 text-[10px] text-muted-foreground">
                                  <AtlasSymbol symbol={s} size={11} />
                                  {SYMBOL_LABELS[s][lang]}
                                </span>
                              ))}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="ring-foreground/5">
            <CardHeader>
              <CardTitle className="text-base">{lang === "de" ? "Auf- und Absteiger" : "Risers and fallers"}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="mb-2 text-xs font-medium text-green-700 dark:text-green-400">{t.risers}</p>
                <ol className="space-y-0.5">
                  {movers.risers.map((r, i) => (
                    <li key={r.city.id}>
                      <button type="button" onClick={() => setSelectedId(r.city.id)} className="flex w-full items-center justify-between rounded px-1 py-0.5 text-left text-xs hover:bg-muted/50">
                        <span className="truncate"><span className="mr-2 text-muted-foreground tabular-nums">{i + 1}.</span>{r.city.name}</span>
                        <span className="ml-2 shrink-0 font-mono text-[11px] text-green-700 dark:text-green-400">{r.from}→{r.to} ({r.delta > 0 ? "+" : ""}{r.delta})</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <p className="mb-2 text-xs font-medium text-red-700 dark:text-red-400">{t.fallers}</p>
                <ol className="space-y-0.5">
                  {movers.fallers.map((r, i) => (
                    <li key={r.city.id}>
                      <button type="button" onClick={() => setSelectedId(r.city.id)} className="flex w-full items-center justify-between rounded px-1 py-0.5 text-left text-xs hover:bg-muted/50">
                        <span className="truncate"><span className="mr-2 text-muted-foreground tabular-nums">{i + 1}.</span>{r.city.name}</span>
                        <span className="ml-2 shrink-0 font-mono text-[11px] text-red-700 dark:text-red-400">{r.from}→{r.to} ({r.delta})</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="mt-8 space-y-2 text-xs leading-relaxed text-muted-foreground">
        <h2 className="text-sm font-medium text-foreground">{t.sources}</h2>
          <p>{t.sourceGeo}</p>
          <p>{t.sourceWater}</p>
          <p>{t.sourceHistory}</p>
          <details className="rounded-md bg-muted/25 p-2">
            <summary className="cursor-pointer font-medium text-foreground/80">{lang === "de" ? "Pro-Stadt-Quellen (Basis)" : "Per-city sources (base)"}</summary>
            <p className="mt-2">{lang === "de" ? "Jede Stadt nutzt dieselbe quellenbasierte Einordnungsbasis (RVR, LWL/Route der Industriekultur, IT.NRW, Stadtprofile). Die Statuswerte sind daraus abgeleitete Vergleichseinschätzungen, keine offiziellen Messwerte." : "Each city uses the same source-based classification basis (RVR, LWL/Route of Industrial Heritage, IT.NRW, municipal profiles). Status values are derived comparative assessments, not official measurements."}</p>
            <ul className="mt-2 list-inside list-disc space-y-1">
              {RUHR_CITIES[0].sources.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </details>
      </div>
    </div>
  );
}
