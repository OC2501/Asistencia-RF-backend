import { Injectable } from '@nestjs/common';
import { ManagerError } from 'src/common/errors/manager.errors'; 
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EmployeeEntity } from './entities/employee.entity';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class EmployeesService {
  constructor(
      @InjectRepository(EmployeeEntity)
      private readonly EmployeeRepository: Repository<EmployeeEntity>,
      private readonly userService: UsersService,  
    ) {}
  
    async create(createEmployeeDto: any) {

      const { userId, ...rest } = createEmployeeDto;

      try {
        const user = await this.userService.findOne(userId);
        if (!user) {
          throw new ManagerError({
            type: 'NOT_FOUND',
            message: 'User not found',
          });
        }
        createEmployeeDto = { ...rest, user };
        const employee = await this.EmployeeRepository.save(createEmployeeDto);
  
        if (!employee) {
          throw new ManagerError({
            type: 'CONFLICT',
            message: 'Employee not created!',
          });
        }
  
        return employee;
      } catch (error) {
        ManagerError.createSignatureError(error.message);
      }
    }
  
    async findAll(paginationDto: PaginationDto, user: any) {
      const { page, limit } = paginationDto;
      const skip = (page - 1) * limit;
      const { role } = user;

      if (role !== 'ADMIN') {
        throw new ManagerError({ type: 'UNAUTHORIZED', message: 'Only admins can list employees' });
      }
      
        try {
        const [total, data] = await Promise.all([
          this.EmployeeRepository.count({ where: { isActive: true } }),
          this.EmployeeRepository
            .createQueryBuilder('employee')
            .where('employee.isActive = :isActive', { isActive: true })
            .leftJoinAndSelect('employee.attendanceRecords', 'attendanceRecords')
            .leftJoinAndSelect('employee.user', 'user')
            .take(limit)
            .skip(skip)
            .getMany(),
        ]);
  
        const lastPage = Math.ceil(total / limit);
  
        return {
          data,
          total,
          page,
          limit,
          lastPage,
        };
      } catch (error) {
        ManagerError.createSignatureError(error.message);
      }
    }
  
    
  
    async findOne(id: string, user?: any) {
      try {
        if (user && user.role !== 'ADMIN' && user.id !== id) {
          throw new ManagerError({ type: 'UNAUTHORIZED', message: 'Unauthorized' });
        }

        const employee = await this.EmployeeRepository
          .createQueryBuilder('employee')
          .where('employee.id = :id AND employee.isActive = :isActive', { id, isActive: true })
          .leftJoinAndSelect('employee.attendanceRecords', 'attendanceRecords')
          .leftJoinAndSelect('employee.user', 'user')
          .getOne();
        
        if (!employee) {
          throw new ManagerError({
            type: 'NOT_FOUND',
            message: 'Employee not found',
          });
        }
      
         return employee;
      } catch (error) {
        ManagerError.createSignatureError(error.message);
      }
    }
  
    async update(id: string, updateEmployeeDto: UpdateEmployeeDto, user: any){
      try {
        // Verificar permisos y existencia
        await this.findOne(id, user);

        const updateResult = await this.EmployeeRepository.update(
          { id, isActive: true },
          updateEmployeeDto,
        );
        if (updateResult.affected === 0) {
          throw new ManagerError({
            type: 'NOT_FOUND',
            message: 'Employee not found',
          });
        }
  
        return updateResult;
      } catch (error) {
        ManagerError.createSignatureError(error.message);
      }
    }
  
    async remove(id: string, user: any) {
      try {
        // Verificar permisos y existencia
        await this.findOne(id, user);

        const updateResult = await this.EmployeeRepository.update(
          { id, isActive: true },
          { isActive: false },
        );
        if (updateResult.affected === 0) {
          throw new ManagerError({
            type: 'NOT_FOUND',
            message: 'User not found',
          });
        }
  
        
        return updateResult;
      } catch (error) {
        ManagerError.createSignatureError(error.message);
      }
    }

    async findOneByUserId(userId: string) {
      const employee = await this.EmployeeRepository.findOne({
        where: { user: { id: userId }, isActive: true },
      });
      return employee;
    }
  
    async setLastAttendance(id: string, date: Date) {
      await this.EmployeeRepository.update(id, {
        lastAttendance: date,
      });
    }
}