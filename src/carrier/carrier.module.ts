import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { UpsService } from './ups/ups.service';
import { UpsAuthService } from './ups-auth/ups-auth.service';

@Module({
  imports: [HttpModule],
  providers: [UpsService, UpsAuthService],
  exports: [UpsService],
})
export class CarrierModule {}
