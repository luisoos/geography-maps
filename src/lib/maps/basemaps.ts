import type { StyleSpecification } from 'maplibre-gl';

export type BasemapProvider = 'esri' | 'osm';

export type BasemapId =
  | 'esri-light-gray'
  | 'esri-dark-gray'
  | 'esri-street'
  | 'esri-topo'
  | 'esri-imagery'
  | 'osm-standard'
  | 'osm-topo'
  | 'osm-hot';

export type BasemapCategory = 'data' | 'street' | 'terrain' | 'satellite';

export type BasemapDefinition = {
  id: BasemapId;
  provider: BasemapProvider;
  providerLabel: string;
  category: BasemapCategory;
  label: { de: string; en: string };
  tiles: string[];
  overlayTiles?: string[];
  tileSize: number;
  maxzoom: number;
  attribution: string;
  attributionHtml: string;
  backgroundColor: string;
  isDark: boolean;
};

const ESRI_BASE = 'https://server.arcgisonline.com/ArcGIS/rest/services';

export const BASEMAPS: BasemapDefinition[] = [
  {
    id: 'esri-light-gray',
    provider: 'esri',
    providerLabel: 'Esri',
    category: 'data',
    label: { de: 'Hellgrau (Minimal)', en: 'Light Gray Canvas' },
    tiles: [`${ESRI_BASE}/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}`],
    overlayTiles: [`${ESRI_BASE}/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}`],
    tileSize: 256,
    maxzoom: 16,
    attribution: 'Tiles © Esri — Esri, DeLorme, NAVTEQ',
    attributionHtml: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ',
    backgroundColor: '#e8edf2',
    isDark: false,
  },
  {
    id: 'esri-dark-gray',
    provider: 'esri',
    providerLabel: 'Esri',
    category: 'data',
    label: { de: 'Dunkelgrau', en: 'Dark Gray Canvas' },
    tiles: [`${ESRI_BASE}/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}`],
    overlayTiles: [`${ESRI_BASE}/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}`],
    tileSize: 256,
    maxzoom: 16,
    attribution: 'Tiles © Esri — Esri, DeLorme, NAVTEQ',
    attributionHtml: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ',
    backgroundColor: '#1f2326',
    isDark: true,
  },
  {
    id: 'esri-street',
    provider: 'esri',
    providerLabel: 'Esri',
    category: 'street',
    label: { de: 'Straßenkarte', en: 'World Street Map' },
    tiles: [`${ESRI_BASE}/World_Street_Map/MapServer/tile/{z}/{y}/{x}`],
    tileSize: 256,
    maxzoom: 19,
    attribution: 'Tiles © Esri — Source: Esri, TomTom, Garmin, FAO, NOAA, USGS',
    attributionHtml: 'Tiles &copy; Esri &mdash; Esri, TomTom, Garmin, USGS',
    backgroundColor: '#dfe7ec',
    isDark: false,
  },
  {
    id: 'esri-topo',
    provider: 'esri',
    providerLabel: 'Esri',
    category: 'terrain',
    label: { de: 'Topografie / Gelände', en: 'World Topo Map' },
    tiles: [`${ESRI_BASE}/World_Topo_Map/MapServer/tile/{z}/{y}/{x}`],
    tileSize: 256,
    maxzoom: 19,
    attribution: 'Tiles © Esri — Esri, HERE, Garmin, Intermap, GEBCO, USGS, GIS User Community',
    attributionHtml: 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, USGS, GEBCO',
    backgroundColor: '#e6e8df',
    isDark: false,
  },
  {
    id: 'esri-imagery',
    provider: 'esri',
    providerLabel: 'Esri',
    category: 'satellite',
    label: { de: 'Satellit', en: 'World Imagery (Satellite)' },
    tiles: [`${ESRI_BASE}/World_Imagery/MapServer/tile/{z}/{y}/{x}`],
    overlayTiles: [`${ESRI_BASE}/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}`],
    tileSize: 256,
    maxzoom: 19,
    attribution: 'Tiles © Esri — Source: Esri, Maxar, Earthstar Geographics, USDA, USGS',
    attributionHtml: 'Tiles &copy; Esri &mdash; Esri, Maxar, Earthstar Geographics',
    backgroundColor: '#1a2736',
    isDark: true,
  },
  {
    id: 'osm-standard',
    provider: 'osm',
    providerLabel: 'OpenStreetMap',
    category: 'street',
    label: { de: 'Standard', en: 'Standard' },
    tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
    tileSize: 256,
    maxzoom: 19,
    attribution: '© OpenStreetMap contributors',
    attributionHtml: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors',
    backgroundColor: '#e8e5df',
    isDark: false,
  },
  {
    id: 'osm-topo',
    provider: 'osm',
    providerLabel: 'OpenStreetMap',
    category: 'terrain',
    label: { de: 'Gelände (OpenTopoMap)', en: 'Terrain (OpenTopoMap)' },
    tiles: [
      'https://a.tile.opentopomap.org/{z}/{x}/{y}.png',
      'https://b.tile.opentopomap.org/{z}/{x}/{y}.png',
      'https://c.tile.opentopomap.org/{z}/{x}/{y}.png',
    ],
    tileSize: 256,
    maxzoom: 17,
    attribution: 'Map data: © OpenStreetMap contributors, SRTM | Style: © OpenTopoMap (CC-BY-SA)',
    attributionHtml: 'Data: &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> | Style: &copy; <a href="https://opentopomap.org" target="_blank" rel="noreferrer">OpenTopoMap</a>',
    backgroundColor: '#e4e9d8',
    isDark: false,
  },
  {
    id: 'osm-hot',
    provider: 'osm',
    providerLabel: 'OpenStreetMap',
    category: 'street',
    label: { de: 'Humanitarian', en: 'Humanitarian' },
    tiles: [
      'https://a.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png',
      'https://b.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png',
    ],
    tileSize: 256,
    maxzoom: 19,
    attribution: '© OpenStreetMap contributors, Tiles style by Humanitarian OpenStreetMap Team',
    attributionHtml: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors, HOT',
    backgroundColor: '#ebe6dc',
    isDark: false,
  },
];

export const BASEMAPS_BY_ID: Record<BasemapId, BasemapDefinition> = BASEMAPS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<BasemapId, BasemapDefinition>,
);

export const DEFAULT_BASEMAP_ID: BasemapId = 'esri-light-gray';

export const BASEMAP_GROUPS: Array<{
  provider: BasemapProvider;
  label: string;
  items: BasemapDefinition[];
}> = [
  {
    provider: 'osm',
    label: 'OpenStreetMap',
    items: BASEMAPS.filter((b) => b.provider === 'osm'),
  },
  {
    provider: 'esri',
    label: 'Esri ArcGIS',
    items: BASEMAPS.filter((b) => b.provider === 'esri'),
  },
];

/**
 * Builds a MapLibre GL v6 StyleSpecification using free public raster XYZ tiles.
 */
export function buildRasterMapStyle(
  basemapId: BasemapId,
  options?: { includeOverlay?: boolean },
): StyleSpecification {
  const basemap = BASEMAPS_BY_ID[basemapId] ?? BASEMAPS_BY_ID[DEFAULT_BASEMAP_ID];
  const includeOverlay = options?.includeOverlay ?? true;

  const sources: StyleSpecification['sources'] = {
    'basemap-base': {
      type: 'raster',
      tiles: basemap.tiles,
      tileSize: basemap.tileSize,
      maxzoom: basemap.maxzoom,
      attribution: basemap.attribution,
    },
  };

  const layers: StyleSpecification['layers'] = [
    {
      id: 'basemap-background',
      type: 'background',
      paint: {
        'background-color': basemap.backgroundColor,
      },
    },
    {
      id: 'basemap-base-layer',
      type: 'raster',
      source: 'basemap-base',
      minzoom: 0,
      maxzoom: 22,
    },
  ];

  if (includeOverlay && basemap.overlayTiles && basemap.overlayTiles.length > 0) {
    sources['basemap-overlay'] = {
      type: 'raster',
      tiles: basemap.overlayTiles,
      tileSize: basemap.tileSize,
      maxzoom: basemap.maxzoom,
    };
    layers.push({
      id: 'basemap-overlay-layer',
      type: 'raster',
      source: 'basemap-overlay',
      minzoom: 0,
      maxzoom: 22,
    });
  }

  return {
    version: 8,
    sources,
    layers,
  };
}

/**
 * Expands a single XYZ tile URL template (supporting both OSM `{x}/{y}` and Esri `{y}/{x}`).
 */
export function resolveTileUrl(template: string, z: number, x: number, y: number): string {
  return template
    .replace('{z}', String(z))
    .replace('{x}', String(x))
    .replace('{y}', String(y));
}

let workerConfigured = false;

/**
 * Safely configures MapLibre GL JS v6 worker URL to serve from `public/maplibre/`.
 * Must run on the client before instantiating any MapLibre Map.
 */
export async function ensureMapLibreWorker(): Promise<void> {
  if (typeof window === 'undefined' || workerConfigured) return;
  workerConfigured = true;
  const { setWorkerUrl } = await import('maplibre-gl');
  setWorkerUrl('/maplibre/maplibre-gl-worker.mjs');
}

export function setMapLibreWorkerSync(setWorkerUrl: (url: string) => void): void {
  if (typeof window === 'undefined' || workerConfigured) return;
  workerConfigured = true;
  setWorkerUrl('/maplibre/maplibre-gl-worker.mjs');
}
