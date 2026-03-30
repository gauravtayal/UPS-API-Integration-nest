import { HttpService } from '@nestjs/axios';
import { Injectable, Logger } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class UpsAuthService {
  constructor(private readonly httpService: HttpService) {}
  private accessToken: string | null = null;
  private tokenExpiry: number | null = null; // Unix timestamp (ms)
  private readonly logger = new Logger(UpsAuthService.name);

  async getAccessToken(): Promise<string> {
    const now = Date.now();
    if (this.accessToken && this.tokenExpiry && now < this.tokenExpiry) {
      return this.accessToken;
    }

    // Acquire new token
    const clientId = process.env.UPS_CLIENT_ID || '';
    const clientSecret = process.env.UPS_CLIENT_SECRET || '';
    const url = `${process.env.UPS_API_URL || ''}/security/v1/oauth/token`;

    try {
      const response = await firstValueFrom(
        this.httpService.post(url, 'grant_type=client_credentials', {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          auth: {
            username: clientId,
            password: clientSecret,
          },
        }),
      );

      const accessToken = response.data.access_token as string;
      this.accessToken = accessToken;
      // Set expiry a bit before actual expiry for safety
      this.tokenExpiry = now + (response.data.expires_in - 60) * 1000;
      return accessToken;
    } catch (error) {
      this.logger.error('Failed to acquire UPS OAuth token', error);
      throw new Error('UPS authentication failed');
    }
  }
}
