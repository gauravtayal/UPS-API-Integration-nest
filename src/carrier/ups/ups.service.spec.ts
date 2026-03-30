import { Test, TestingModule } from '@nestjs/testing';
import { UpsService } from './ups.service';
import { UpsAuthService } from '../ups-auth/ups-auth.service';

describe('UpsService', () => {
  let service: UpsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UpsService,
        {
          provide: UpsAuthService,
          useValue: {
            getAccessToken: jest.fn().mockResolvedValue('test-token'),
          },
        },
      ],
    }).compile();

    service = module.get<UpsService>(UpsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
