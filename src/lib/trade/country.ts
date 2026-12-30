export type CountryMetadata = {
  code: number;
  name: string;
  iso2: string;
  iso3: string;
  continent: string;
  lat: number;
  lon: number;
};

export type ContinentInfo = {
  id: string;
  name: string;
  lat: number;
  lon: number;
  countryCodes: number[];
};