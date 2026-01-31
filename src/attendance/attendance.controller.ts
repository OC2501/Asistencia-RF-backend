import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { CreateAttendanceDto } from './dto/create-attendance.dto';


@Controller('attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Post()
  async mark(@Body() createAttendanceDto: CreateAttendanceDto) {
    const record = await this.attendanceService.mark(createAttendanceDto);
    return { id: record.id, message: 'Asistencia registrada' };
  }

  @Get()
  async getAll(
    @Query('employeeId') employeeId?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
    @Query('type') type?: 'entry' | 'exit',
  ) {
    return await this.attendanceService.getAll({
      employeeId,
      startDate,
      endDate,
      type,
    });
  }

  @Get('stats')
  async getStats(
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
    @Query('employeeId') employeeId?: string,
  ) {
    return await this.attendanceService.getStats({
      startDate,
      endDate,
      employeeId,
    });
  }
}
