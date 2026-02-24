import { IsArray, ArrayNotEmpty, IsNumber, ArrayMinSize, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CompareDto {
  @ApiProperty({
    description: 'Descriptor facial a comparar',
    type: [Number],
  })
  @IsArray()
  @ArrayNotEmpty()
  @ArrayMinSize(64) // puedes ajustar a 128 si usas 128-long descriptors
  @IsNumber({}, { each: true })
  descriptor: number[];

  @ApiProperty({
    description: 'Umbral de similitud (entre 0 y 1)',
    type: Number,
    default: 0.6,
  })
  @IsNumber()
  @IsOptional()
  threshold?: number;
}

export class VerifyDto {
  @ApiProperty({
    description: 'Descriptor facial a comparar',
    type: [Number],
  })
  @IsArray()
  @ArrayNotEmpty()
  @ArrayMinSize(64)
  @IsNumber({}, { each: true })
  descriptor1: number[];

  @ApiProperty({
    description: 'Descriptor facial a comparar',
    type: [Number],
  })
  @IsArray()
  @ArrayNotEmpty()
  @ArrayMinSize(64)
  @IsNumber({}, { each: true })
  descriptor2: number[];

  @ApiProperty({
    description: 'Umbral de similitud (entre 0 y 1)',
    type: Number,
    default: 0.6,
  })
  @IsNumber()
  @IsOptional()
  threshold?: number;
}