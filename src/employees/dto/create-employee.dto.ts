import { IsString, IsEmail, IsArray, IsNumber, Length, IsOptional, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
export class CreateEmployeeDto {
  @ApiProperty({ example: 'John Doe' })
  @IsString()
  @Length(3, 100)
  name: string;

  @ApiProperty({ example: 'LbL0k@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '1234567890' })
  @IsString()
  @Length(5, 20)
  documentId: string;

  @ApiProperty({ example: 'Engineering' })
  @IsString()
  @Length(2, 50)
  department: string;

  @ApiProperty({ example: 'Software Developer' })
  @Length(2, 100)
  position: string;

  @ApiProperty({ example: 'https://example.com/photo.jpg' })
  @IsString()
  @IsOptional()
  photoUrl?: string;

  @ApiProperty({ example: [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0] })
  @IsOptional()
  @IsArray()
  @IsNumber({}, { each: true })
  faceDescriptor?: number[];  // Array de 128 números

  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @IsUUID()
  userId: string;
}
