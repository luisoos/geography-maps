import type { ContinentInfo } from './country';

export const CONTINENTS: Record<string, ContinentInfo> = {
  Europe: {
    id: 'Europe',
    name: 'Europe',
    lat: 50.0,
    lon: 15.0,
    countryCodes: [
      276, 826, 250, 380, 724, 528, 372, 56, 40, 756, 616,
      752, 578, 208, 246, 620, 300, 203, 642, 348, 100,
      703, 191, 440, 428, 233, 705, 442, 196, 470, 352,
      792, 804, 688, 70, 8, 112, 498, 807, 499, 268, 51, 31,
    ],
  },
  Asia: {
    id: 'Asia',
    name: 'Asia',
    lat: 30.0,
    lon: 90.0,
    countryCodes: [
      156, 392, 356, 410, 704, 608, 764, 360, 458, 586,
      50, 144, 104, 116, 702, 490, 344, 496, 398, 860,
      795, 417, 762, 524, 418, 96, 364, 368, 682, 784,
      634, 414, 48, 512, 400, 376, 422, 760, 887, 275,
    ],
  },
  Africa: {
    id: 'Africa',
    name: 'Africa',
    lat: 2.0,
    lon: 22.0,
    countryCodes: [
      566, 710, 818, 12, 504, 788, 404, 231, 834, 288,
      384, 120, 686, 24, 508, 180, 894, 716, 800, 646,
      72, 516, 434, 729, 480, 478, 148, 466, 854, 174,
      262, 232, 678, 226, 324, 694, 270,
    ],
  },
  'North America': {
    id: 'North America',
    name: 'North America',
    lat: 45.0,
    lon: -100.0,
    countryCodes: [
      840, 124, 484, 320, 192, 214, 332, 222, 340, 558,
      188, 591, 388, 780,
    ],
  },
  'South America': {
    id: 'South America',
    name: 'South America',
    lat: -15.0,
    lon: -60.0,
    countryCodes: [
      76, 32, 152, 170, 604, 862, 218, 858, 68, 600,
    ],
  },
  Oceania: {
    id: 'Oceania',
    name: 'Oceania',
    lat: -25.0,
    lon: 135.0,
    countryCodes: [
      36, 554, 598, 242,
    ],
  },
};

export const CONTINENT_LIST = Object.values(CONTINENTS);

export function getContinentForCountry(code: number): string {
  for (const [name, continent] of Object.entries(CONTINENTS)) {
    if (continent.countryCodes.includes(code)) {
      return name;
    }
  }
  return 'Other';
}