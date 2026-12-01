import { Controller, Get, Query } from '@nestjs/common';
import type { CantonSummary } from '../municipalities/municipality-list.response';
import { CantonsService } from './cantons.service';
import { ListCantonsQuery } from './list-cantons.query';

@Controller('cantons')
export class CantonsController {
  constructor(private readonly cantons: CantonsService) {}

  // The query is not used, only validated, so unknown parameters are rejected like on /municipalities.
  @Get()
  list(@Query() _query: ListCantonsQuery): Promise<CantonSummary[]> {
    return this.cantons.list();
  }
}
