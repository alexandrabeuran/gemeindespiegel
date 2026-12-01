import { HttpResourceRef, httpResource } from '@angular/common/http';
import { Injectable, Signal } from '@angular/core';
import { MunicipalityList } from './municipality-list';

const PAGE_SIZE = 50;

@Injectable({ providedIn: 'root' })
export class MunicipalityApi {
  list(page: Signal<number>): HttpResourceRef<MunicipalityList | undefined> {
    // page() is read inside the function, so Angular sends a new request
    // whenever the page signal changes.
    return httpResource<MunicipalityList>(() => ({
      url: '/api/municipalities',
      params: { limit: PAGE_SIZE, offset: (page() - 1) * PAGE_SIZE },
    }));
  }
}
