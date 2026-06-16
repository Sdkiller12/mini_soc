import { IsDateString, IsIP, IsNumber, IsOptional, IsString } from 'class-validator';

export class WebhookDto {
  @IsDateString()
  @IsOptional()
  timestamp?: string;

  @IsNumber()
  deviceId: number;

  @IsIP()
  sourceIp: string;

  @IsIP()
  destinationIp: string;

  @IsString()
  attackType: string;

  @IsString()
  @IsOptional()
  payloadData?: string;
}
