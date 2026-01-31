import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AttendanceRecordEntity } from './entities/attendance-record.entity';
import { EmployeeEntity } from '../employees/entities/employee.entity';
import { CreateAttendanceDto } from './dto/create-attendance.dto';

@Injectable()
export class AttendanceService {
  constructor(
    @InjectRepository(AttendanceRecordEntity)
    private readonly recordRepository: Repository<AttendanceRecordEntity>,
    @InjectRepository(EmployeeEntity)
    private readonly employeeRepository: Repository<EmployeeEntity>,
  ) {}

  async mark(createAttendanceDto: CreateAttendanceDto): Promise<AttendanceRecordEntity> {
    // Verificar que el empleado existe
    const employee = await this.employeeRepository.findOne({
      where: { id: createAttendanceDto.employeeId, isActive: true },
    });

    if (!employee) {
      throw new NotFoundException('Empleado no encontrado');
    }

    const record = this.recordRepository.create({
      ...createAttendanceDto,
      timestamp: new Date(createAttendanceDto.timestamp),
    });

    // Actualizar último registro de asistencia
    employee.lastAttendance = new Date();
    await this.employeeRepository.save(employee);

    return await this.recordRepository.save(record);
  }

  async getAll(filters?: {
    employeeId?: string;
    startDate?: string;
    endDate?: string;
    type?: 'entry' | 'exit';
  }): Promise<AttendanceRecordEntity[]> {
    const query = this.recordRepository.createQueryBuilder('record');

    if (filters?.employeeId) {
      query.where('record.employeeId = :employeeId', { employeeId: filters.employeeId });
    }

    if (filters?.type) {
      query.andWhere('record.type = :type', { type: filters.type });
    }

    if (filters?.startDate) {
      query.andWhere('record.timestamp >= :startDate', {
        startDate: new Date(filters.startDate),
      });
    }

    if (filters?.endDate) {
      query.andWhere('record.timestamp <= :endDate', {
        endDate: new Date(filters.endDate),
      });
    }

    query.leftJoinAndSelect('record.employee', 'employee');
    query.orderBy('record.timestamp', 'DESC');

    return await query.getMany();
  }

  async getStats(filters?: {
    startDate?: string;
    endDate?: string;
    employeeId?: string;
  }): Promise<any> {
    const query = this.recordRepository.createQueryBuilder('record');

    if (filters?.employeeId) {
      query.where('record.employeeId = :employeeId', { employeeId: filters.employeeId });
    }

    if (filters?.startDate) {
      query.andWhere('record.timestamp >= :startDate', {
        startDate: new Date(filters.startDate),
      });
    }

    if (filters?.endDate) {
      query.andWhere('record.timestamp <= :endDate', {
        endDate: new Date(filters.endDate),
      });
    }

    const records = await query.getMany();

    return {
      totalRecords: records.length,
      entries: records.filter(r => String(r.type).toLowerCase() === 'entry').length,
      exits: records.filter(r => String(r.type).toLowerCase() === 'exit').length,
      averageConfidence: records.length > 0 
        ? records.reduce((sum, r) => sum + r.confidence, 0) / records.length
        : 0,
      uniqueEmployees: new Set(records.map(r => r.employeeId)).size,
    };
  }
}
