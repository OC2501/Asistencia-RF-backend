import { IsOptional, IsString, IsIn } from 'class-validator';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class QueryAttendanceDto extends PaginationDto {
  @ApiPropertyOptional({
    description: 'Filter by employee ID',
    example: 'a1b2c3d4-e5f6-7890-1234-567890abcdef',
  })
  @IsOptional()
  @IsString()
  employeeId?: string;

  @ApiPropertyOptional({
    description: 'Filter records from this date forward (ISO 8601 format)',
    example: '2024-01-01T00:00:00.000Z',
  })
  @IsOptional()
  @IsString()
  startDate?: string;

  @ApiPropertyOptional({
    description: 'Filter records up to this date (ISO 8601 format)',
    example: '2024-01-31T23:59:59.999Z',
  })
  @IsOptional()
  @IsString()
  endDate?: string;

  @ApiPropertyOptional({ enum: ['entry', 'exit'], description: 'Filter by attendance type' })
  @IsOptional()
  @IsIn(['entry', 'exit'])
  type?: 'entry' | 'exit';
}