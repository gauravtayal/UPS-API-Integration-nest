import { HttpService } from '@nestjs/axios';
import { Test, TestingModule } from '@nestjs/testing';
import { UpsAuthService } from './ups-auth.service';

describe('UpsAuthService', () => {
  let service: UpsAuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UpsAuthService,
        {
          provide: HttpService,
          useValue: {
            post: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<UpsAuthService>(UpsAuthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
