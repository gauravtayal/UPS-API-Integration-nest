import { Injectable } from '@nestjs/common';
import { Carrier } from '../carrier.interface';
import { RateRequestDto } from 'src/dto/rate-request.dto';
import { RateResponseDto } from 'src/dto/rate-response.dto';
import { UpsAuthService } from '../ups-auth/ups-auth.service';

@Injectable()
export class UpsService implements Carrier {
  constructor(private readonly upsAuthService: UpsAuthService) {}

  async getRates(request: RateRequestDto): Promise<RateResponseDto> {
    // 1. Validate and map RateRequestDto to UPS API format
    const token = await this.upsAuthService.getAccessToken();
    // 2. Acquire OAuth token (call auth service)
    // 3. Make HTTP request to UPS API (stubbed/mocked for now)
    // 4. Normalize UPS response to RateResponseDto
    // 5. Handle and map errors

    // For now, return a stubbed response:
    return {
      quotes: [
        {
          carrier: 'UPS',
          serviceLevel: 'Ground',
          totalCharge: 25.5,
          currency: 'USD',
          estimatedDelivery: '2026-04-01',
        },
      ],
    };
  }
}
