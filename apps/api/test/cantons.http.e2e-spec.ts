import request from 'supertest';
import { DataSource } from 'typeorm';
import { databaseOptions } from '../src/database/database-options';
import { seed } from './seed';
import { type RunningApi, startApi } from './start-api';

// The built app over HTTP: module wiring, validation and the service together.
// The sorting is tested in the service e2e test.
describe('GET /api/cantons', () => {
  let api: RunningApi;

  beforeAll(async () => {
    const dataSource = await new DataSource(
      databaseOptions(process.env),
    ).initialize();
    await seed(dataSource);
    await dataSource.destroy();
    api = await startApi();
  });

  afterAll(async () => {
    await api?.stop();
  });

  it('lists the cantons', async () => {
    const response = await request(api.url).get('/api/cantons').expect(200);

    expect(response.body).toEqual([
      { abbreviation: 'BE', name: 'Bern' },
      { abbreviation: 'NE', name: 'Neuchâtel' },
      { abbreviation: 'ZH', name: 'Zürich' },
    ]);
  });

  it('answers 400 naming an unknown parameter', async () => {
    const response = await request(api.url)
      .get('/api/cantons?colour=red')
      .expect(400);

    expect(JSON.stringify(response.body)).toContain('colour');
  });
});
