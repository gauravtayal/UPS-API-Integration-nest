import { Body, Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { RateRequestDto } from './dto/rate-request.dto';
import { RateResponseDto } from './dto/rate-response.dto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('rates')
  getRates(@Body() request: RateRequestDto): Promise<RateResponseDto> {
    return this.appService.getRates(request);
  }
}
