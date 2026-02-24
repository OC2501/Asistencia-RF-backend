import { Controller, Get, Post, Body, Query, UseInterceptors, ClassSerializerInterceptor, Patch, Param, ParseUUIDPipe } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Auth } from 'src/common/decorators/auth.decorators';
import { CurrentUser } from 'src/common/decorators/current-user.decorators';
import { QueryAttendanceDto } from './dto/query-attendance.dto';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';


@ApiTags('Attendance')
@ApiBearerAuth()
@Auth()
@UseInterceptors(ClassSerializerInterceptor)
@Controller('attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Post()
  @ApiOperation({ summary: 'Mark attendance' })
  async mark(@Body() createAttendanceDto: CreateAttendanceDto, @CurrentUser() user: any) {
    const record = await this.attendanceService.mark(createAttendanceDto, user);
    return { id: record.id, message: 'Asistencia registrada' };
  }

  @Get()
  @ApiOperation({ summary: 'Get all attendance records' })
  async findAll(
    @CurrentUser() user: any,
    @Query() queryAttendanceDto: QueryAttendanceDto,
  ) {
    const { page, limit, ...filters } = queryAttendanceDto;
    return await this.attendanceService.findAll(
      filters,
      user,
      { page, limit },
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get attendance record by ID' })
  async findOne(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: any) {
    return await this.attendanceService.findOne(id, user);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update attendance record by ID' })
  async update(@Param('id', ParseUUIDPipe) id: string, @Body() updateAttendanceDto: UpdateAttendanceDto, @CurrentUser() user: any) {
    return await this.attendanceService.update(id, updateAttendanceDto, user);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get attendance statistics' })
  async getStats(
    @CurrentUser() user: any,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
    @Query('employeeId') employeeId?: string,
  ) {
    return await this.attendanceService.getStats({
      startDate,
      endDate,
      employeeId,
    }, user);
  }
}
