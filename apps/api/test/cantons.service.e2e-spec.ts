import { DataSource } from 'typeorm';
import { CantonsService } from '../src/cantons/cantons.service';
import { databaseOptions } from '../src/database/database-options';
import { seed } from './seed';

describe('CantonsService (PostgreSQL)', () => {
  let dataSource: DataSource;
  let service: CantonsService;

  beforeAll(async () => {
    dataSource = await new DataSource(
      databaseOptions(process.env),
    ).initialize();
    await seed(dataSource);
    service = new CantonsService(dataSource);
  });

  afterAll(async () => {
    await dataSource?.destroy();
  });

  it('lists all cantons by name', async () => {
    expect(await service.list()).toEqual([
      { abbreviation: 'BE', name: 'Bern' },
      { abbreviation: 'NE', name: 'Neuchâtel' },
      { abbreviation: 'ZH', name: 'Zürich' },
    ]);
  });

  // The 26 real names sort the same in byte order and ICU order, so only a made-up canton shows the difference.
  it('sorts a leading umlaut like its base letter', async () => {
    await dataSource.query(
      "INSERT INTO canton (bfs_number, abbreviation, name) VALUES (99, 'XX', 'Ämmital')",
    );
    try {
      const names = (await service.list()).map((canton) => canton.name);

      expect(names).toEqual(['Ämmital', 'Bern', 'Neuchâtel', 'Zürich']);
    } finally {
      await dataSource.query('DELETE FROM canton WHERE bfs_number = 99');
    }
  });
});
