import { IsUUID, IsEnum, IsISO8601, IsNumber, Min, Max, IsOptional } from 'class-validator';
import { Method } from 'src/common/enums/method';
import { Status } from 'src/common/enums/status';
import { AttendanceType } from 'src/common/enums/types';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAttendanceDto {
  @ApiProperty( { description: 'ID of the employee', example: '123e4567-e89b-12d3-a456-426614174000' } )
  @IsUUID()
  employeeId: string;

  @ApiProperty( { description: 'Type of attendance', example: 'ENTRY' } )
  @IsEnum(AttendanceType)
  type: AttendanceType;

  @ApiProperty( { description: 'Method of attendance', example: 'FACIAL' } )
  @IsEnum(Method)
  method: Method;

  @ApiProperty( { description: 'Status of attendance', example: 'ONTIME' } )
  @IsEnum(Status)
  status: Status;

  @ApiProperty( { description: 'Timestamp of the attendance record', example: '2024-06-01T08:30:00Z' } )
  @IsISO8601()
  timestamp: string;

  @ApiProperty( { description: 'Confidence level of the recognition (between 0 and 1)', example: 0.95, required: false } )
  @IsNumber()
  @Min(0)
  @Max(1)
  @IsOptional()
  confidence?: number;

  @ApiProperty( { description: 'Additional notes for the attendance record', example: 'Employee arrived on time', required: false } )
  @IsOptional()
  notes?: string;
}
