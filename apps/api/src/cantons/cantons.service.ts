import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { CantonSummary } from '../municipalities/municipality-list.response';

interface CantonRow {
  abbreviation: string;
  name: string;
}

// ICU's Swiss German collation sorts umlauts like their base letter, the same as the municipality names.
const LIST_CANTONS = `
  SELECT abbreviation, name
  FROM canton
  ORDER BY name COLLATE "de-CH-x-icu"
`;

@Injectable()
export class CantonsService {
  constructor(private readonly dataSource: DataSource) {}

  async list(): Promise<CantonSummary[]> {
    const rows: CantonRow[] = await this.dataSource.query(LIST_CANTONS);
    return rows.map((row) => ({
      abbreviation: row.abbreviation,
      name: row.name,
    }));
  }
}
