// src/dto/rate-response.dto.ts

export class RateQuoteDto {
  carrier!: string; // e.g., 'UPS'
  serviceLevel!: string; // e.g., 'Ground', '2nd Day Air'
  totalCharge!: number; // e.g., 25.50
  currency!: string; // e.g., 'USD'
  estimatedDelivery!: string; // ISO date string, e.g., '2026-04-01'
}

export class RateResponseDto {
  quotes!: RateQuoteDto[];
}
