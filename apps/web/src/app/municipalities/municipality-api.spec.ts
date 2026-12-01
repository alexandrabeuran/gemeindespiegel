import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { ApplicationRef, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MunicipalityApi } from './municipality-api';
import { MunicipalityList } from './municipality-list';

describe('MunicipalityApi', () => {
  let httpTesting: HttpTestingController;
  let api: MunicipalityApi;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    httpTesting = TestBed.inject(HttpTestingController);
    api = TestBed.inject(MunicipalityApi);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('requests page 1 as limit=50 and offset=0', () => {
    TestBed.runInInjectionContext(() => api.list(signal(1)));
    TestBed.tick();

    httpTesting.expectOne('/api/municipalities?limit=50&offset=0');
  });

  it('requests page 3 as limit=50 and offset=100', () => {
    TestBed.runInInjectionContext(() => api.list(signal(3)));
    TestBed.tick();

    httpTesting.expectOne('/api/municipalities?limit=50&offset=100');
  });

  it('returns the list from the API', async () => {
    const list = TestBed.runInInjectionContext(() => api.list(signal(1)));
    TestBed.tick();

    httpTesting
      .expectOne('/api/municipalities?limit=50&offset=0')
      .flush(zurichOnly);
    await TestBed.inject(ApplicationRef).whenStable();

    expect(list.value()).toEqual(zurichOnly);
  });

  it('reports an error when the API answers 503', async () => {
    const list = TestBed.runInInjectionContext(() => api.list(signal(1)));
    TestBed.tick();

    httpTesting
      .expectOne('/api/municipalities?limit=50&offset=0')
      .flush(null, { status: 503, statusText: 'Service Unavailable' });
    await TestBed.inject(ApplicationRef).whenStable();

    expect(list.error()).toBeTruthy();
  });
});

const zurichOnly: MunicipalityList = {
  year: 2027,
  total: 1,
  limit: 50,
  offset: 0,
  items: [
    {
      bfsNumber: 261,
      name: 'Zürich',
      canton: { abbreviation: 'ZH', name: 'Zürich' },
      price: { averageTotal: 27.84, multipleOperators: false },
    },
  ],
};
