import { IsNotEmpty, IsDateString, IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateWorkRecordDto {
  @ApiProperty()
  @IsDateString()
  @IsNotEmpty()
  date: string;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  workTypeId: number;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  volume: number;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  executorFullName: string;
}

export class UpdateWorkRecordDto {
  @ApiProperty({ required: false })
  @IsDateString()
  date?: string;

  @ApiProperty({ required: false })
  @IsNumber()
  workTypeId?: number;

  @ApiProperty({ required: false })
  @IsNumber()
  volume?: number;

  @ApiProperty({ required: false })
  @IsString()
  executorFullName?: string;
}
