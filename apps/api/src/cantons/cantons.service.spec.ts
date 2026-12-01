import type { DataSource } from 'typeorm';
import { CantonsService } from './cantons.service';

// Answers the SQL query the way the pg driver would; bfs_number is there to check that it is left out.
// The SQL itself is tested against PostgreSQL in the e2e test.
function fakeDataSource() {
  const query = jest.fn(async () => [
    { bfs_number: 1, abbreviation: 'ZH', name: 'Zürich' },
    { bfs_number: 2, abbreviation: 'BE', name: 'Bern' },
  ]);
  return { query, dataSource: { query } as unknown as DataSource };
}

describe('CantonsService', () => {
  it('turns database rows into the response', async () => {
    const { dataSource } = fakeDataSource();

    const result = await new CantonsService(dataSource).list();

    expect(result).toEqual([
      { abbreviation: 'ZH', name: 'Zürich' },
      { abbreviation: 'BE', name: 'Bern' },
    ]);
  });
});
