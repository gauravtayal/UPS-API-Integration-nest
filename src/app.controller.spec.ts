import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RateRequestDto } from './dto/rate-request.dto';
import { RateResponseDto } from './dto/rate-response.dto';

describe('AppController', () => {
  let appController: AppController;
  let appService: { getHello: jest.Mock; getRates: jest.Mock };
  const mockResponse: RateResponseDto = {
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
  const mockRequest: RateRequestDto = {
    origin: {
      country: 'US',
      postalCode: '10001',
      city: 'New York',
      state: 'NY',
    },
    destination: {
      country: 'US',
      postalCode: '94105',
      city: 'San Francisco',
      state: 'CA',
    },
    packages: [
      {
        weight: 2,
        length: 30,
        width: 20,
        height: 10,
      },
    ],
    serviceType: 'Ground',
  };

  beforeEach(async () => {
    appService = {
      getHello: jest.fn().mockReturnValue('UPS Integration API is running'),
      getRates: jest.fn().mockResolvedValue(mockResponse),
    };

    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        {
          provide: AppService,
          useValue: appService,
        },
      ],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('should return health text', () => {
      expect(appController.getHello()).toBe('UPS Integration API is running');
    });

    it('should return UPS rate data', async () => {
      await expect(appController.getRates(mockRequest)).resolves.toEqual(
        mockResponse,
      );
      expect(appService.getRates).toHaveBeenCalledWith(mockRequest);
    });
  });
});
