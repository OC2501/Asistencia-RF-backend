import { IsUUID, IsEnum, IsISO8601, IsNumber, Min, Max } from 'class-validator';
import { AttendanceType } from 'src/common/enums/status';

export class CreateAttendanceDto {
  @IsUUID()
  employeeId: string;

  @IsEnum(AttendanceType)
  type: AttendanceType;

  @IsISO8601()
  timestamp: string;

  @IsNumber()
  @Min(0)
  @Max(1)
  confidence: number;
}
