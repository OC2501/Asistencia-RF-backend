import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AttendanceRecordEntity } from './entities/attendance-record.entity';
import { EmployeeEntity } from '../employees/entities/employee.entity';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { ManagerError } from 'src/common/errors/manager.errors';
import { EmployeesService } from 'src/employees/employees.service';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';
import { PaginationDto } from 'src/common/dtos/pagination.dto';

@Injectable()
export class AttendanceService {
  constructor(
    @InjectRepository(AttendanceRecordEntity)
    private readonly attendanceRecordRepository: Repository<AttendanceRecordEntity>,

    private readonly employeesService: EmployeesService,
  ) {}

  async mark(createAttendanceDto: CreateAttendanceDto, user: any): Promise<AttendanceRecordEntity> {
    
    let employee: EmployeeEntity | undefined | null = null;

    if (user.role !== 'ADMIN') {
      // Buscar el empleado asociado al usuario logueado
      employee = await this.employeesService.findOneByUserId(user.id);
      if (!employee) {
        throw new NotFoundException('No se encontró un perfil de empleado asociado a este usuario.');
      }
    } else {
      // Si es ADMIN, debe venir el employeeId en el DTO
      if (!createAttendanceDto.employeeId) {
        throw new BadRequestException('El ID del empleado es requerido para administradores.');
      }
      employee = await this.employeesService.findOne(createAttendanceDto.employeeId);
    }

    if (!employee) {
      throw new NotFoundException('Empleado no encontrado');
    }

    const record = this.attendanceRecordRepository.create(createAttendanceDto);
    // Relacionar explícitamente la entidad asegura que se guarde bien el ID
    record.employee = employee;
    
    const savedRecord = await this.attendanceRecordRepository.save(record);

    // Actualizar la última asistencia del empleado
    await this.employeesService.setLastAttendance(employee.id, savedRecord.timestamp);

    return savedRecord;
  }

  async findAll(
    filters: {
      employeeId?: string;
      startDate?: string;
      endDate?: string;
      type?: 'entry' | 'exit';
    },
    user: any,
    pagination: PaginationDto
  ): Promise<AttendanceRecordEntity[]> {
    const { page, limit } = pagination;
    const skip = (page - 1) * limit;

    const query = this.attendanceRecordRepository
      .createQueryBuilder('record')
      .leftJoinAndSelect('record.employee', 'employee')
      .take(limit)
      .skip(skip);

      if (user.role !== 'ADMIN') { 
        if (filters?.employeeId && filters.employeeId !== user.id) {
          throw new ManagerError({
            type: 'UNAUTHORIZED',
            message: 'No tiene permisos para ver la asistencia de otros empleados.',
          });
        }
        query.where('record.employeeId = :employeeId', { employeeId: user.id });
      }

    if (filters?.employeeId) {
      query.andWhere('record.employeeId = :employeeId', {
        employeeId: filters.employeeId,
      });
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

  async getStats(
    filters: {
      startDate?: string;
      endDate?: string;
      employeeId?: string;
    },
    user: any,
  ): Promise<any> {
    const query = this.attendanceRecordRepository.createQueryBuilder('record');
    let { employeeId } = filters;

    if (user.role !== 'ADMIN') {
      if (employeeId && employeeId !== user.id) {
        throw new ManagerError({
          type: 'UNAUTHORIZED',
          message: 'No tiene permisos para ver las estadísticas de otros empleados.',
        });
      }
      employeeId = user.id;
    }

    if (employeeId) {
      query.where('record.employeeId = :employeeId', {
        employeeId,
      });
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
      entries: records.filter((r) => String(r.type).toLowerCase() === 'entry').length,
      exits: records.filter((r) => String(r.type).toLowerCase() === 'exit').length,
      averageConfidence:
        records.length > 0
          ? records.reduce((sum, r) => sum + (r.confidence ?? 0), 0) / records.length
          : 0,
      uniqueEmployees: new Set(records.map((r) => r.employeeId)).size,
    };
  }

    async findOne(id: string, user?: any) {
      try {
        if (user && user.role !== 'ADMIN' && user.id !== id) {
          throw new ManagerError({ type: 'UNAUTHORIZED', message: 'Unauthorized' });
        }

        const record = await this.attendanceRecordRepository
          .createQueryBuilder('record')
          .where('record.id = :id', { id })
          .leftJoinAndSelect('record.employee', 'employee')
          .getOne();
        
        if (!record) {
          throw new ManagerError({
            type: 'NOT_FOUND',
            message: 'Attendance record not found',
          });
        }
      
         return record;
      } catch (error) {
        ManagerError.createSignatureError(error.message);
      }
    }
    async update(id: string, updateAttendanceDto: UpdateAttendanceDto, user: any){
      try {
        // Verificar permisos y existencia
        await this.findOne(id, user);

        const updateResult = await this.attendanceRecordRepository.update(
          { id, isActive: true },
          updateAttendanceDto,
        );
        if (updateResult.affected === 0) {
          throw new ManagerError({
            type: 'NOT_FOUND',
            message: 'Attendance record not found',
          });
        }
  
        return updateResult;
      } catch (error) {
        ManagerError.createSignatureError(error.message);
      }
    }
}
