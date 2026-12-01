import { Module } from '@nestjs/common';
import { CantonsController } from './cantons.controller';
import { CantonsService } from './cantons.service';

@Module({
  controllers: [CantonsController],
  providers: [CantonsService],
})
export class CantonsModule {}
