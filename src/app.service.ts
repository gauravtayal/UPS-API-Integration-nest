import { Injectable } from '@nestjs/common';
import { UpsService } from './carrier/ups/ups.service';
import { RateRequestDto } from './dto/rate-request.dto';
import { RateResponseDto } from './dto/rate-response.dto';

@Injectable()
export class AppService {
  constructor(private readonly upsService: UpsService) {}

  getHello(): string {
    return 'UPS Integration API is running';
  }

  async getRates(request: RateRequestDto): Promise<RateResponseDto> {
    return this.upsService.getRates(request);
  }
}
