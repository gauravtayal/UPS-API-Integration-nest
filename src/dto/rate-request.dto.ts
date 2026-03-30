// src/dto/rate-request.dto.ts

import {
  IsString,
  IsNumber,
  IsOptional,
  ValidateNested,
  IsArray,
  IsNotEmpty,
} from 'class-validator';
import { Type } from 'class-transformer';

export class AddressDto {
  @IsString()
  @IsNotEmpty()
  country!: string;

  @IsString()
  @IsNotEmpty()
  postalCode!: string;

  @IsString()
  @IsNotEmpty()
  city!: string;

  @IsString()
  @IsOptional()
  state?: string;

  @IsString()
  @IsOptional()
  addressLine1?: string;
}

export class PackageDto {
  @IsNumber()
  weight!: number; // in kg

  @IsNumber()
  length!: number; // in cm

  @IsNumber()
  width!: number; // in cm

  @IsNumber()
  height!: number; // in cm
}

export class RateRequestDto {
  @ValidateNested()
  @Type(() => AddressDto)
  origin!: AddressDto;

  @ValidateNested()
  @Type(() => AddressDto)
  destination!: AddressDto;

  @ValidateNested({ each: true })
  @Type(() => PackageDto)
  @IsArray()
  packages!: PackageDto[];

  @IsString()
  @IsOptional()
  serviceType?: string; // e.g., 'Ground', '2nd Day Air'
}
