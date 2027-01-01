import type { SymbolKey } from './data';

export type RuhrSymbolLocation = {
  latitude: number;
  longitude: number;
  place: string;
  osmUrl: string;
};

export const RUHR_SYMBOL_LOCATIONS: Partial<
  Record<string, Partial<Record<SymbolKey, RuhrSymbolLocation>>>
> = {
  '05112000': {
    harbor: {
      latitude: 51.449889,
      longitude: 6.7429615,
      place: 'Duisburger Hafen AG',
      osmUrl: 'https://www.openstreetmap.org/way/125393230',
    },
  },
  '05913000': {
    technology: {
      latitude: 51.4933383,
      longitude: 7.4069939,
      place: 'Technologiezentrum Dortmund',
      osmUrl: 'https://www.openstreetmap.org/way/854709460',
    },
    university: {
      latitude: 51.4914844,
      longitude: 7.4122739,
      place: 'Technische Universität Dortmund',
      osmUrl: 'https://www.openstreetmap.org/relation/6188406',
    },
  },
};
