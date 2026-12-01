// Written by hand to match apps/api/src/municipalities/municipality-list.response.ts.
// Replaced by types generated from openapi.json after C3.3.

export interface CantonSummary {
  abbreviation: string;
  name: string;
}

export interface PriceSummary {
  // Rp./kWh
  averageTotal: number;
  multipleOperators: boolean;
}

export interface MunicipalityListItem {
  bfsNumber: number;
  name: string;
  canton: CantonSummary;
  price: PriceSummary | null;
}

export interface MunicipalityList {
  // null when there is no price data at all.
  year: number | null;
  // All matches, not only this page.
  total: number;
  limit: number;
  offset: number;
  items: MunicipalityListItem[];
}
