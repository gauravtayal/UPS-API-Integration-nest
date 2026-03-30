import { RateRequestDto } from 'src/dto/rate-request.dto';
import { RateResponseDto } from 'src/dto/rate-response.dto';

export interface Carrier {
  getRates(request: RateRequestDto): Promise<RateResponseDto>;
}
