import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EmployeeEntity } from './entities/employee.entity';
import * as bcrypt from 'bcrypt';
import { CreateEmployeeDto } from './dto/create-employee.dto';

@Injectable()
export class EmployeesService {
  constructor(
    @InjectRepository(EmployeeEntity)
    private readonly employeeRepository: Repository<EmployeeEntity>,
  ) {}

  async create(createEmployeeDto: CreateEmployeeDto): Promise<EmployeeEntity> {
    // Verificar que no existe con el mismo email o documento
    const existing = await this.employeeRepository.findOne({
      where: [
        { email: createEmployeeDto.email },
        { documentId: createEmployeeDto.documentId },
      ],
    });

    if (existing) {
      throw new BadRequestException('Empleado ya registrado');
    }

    const employee = this.employeeRepository.create(createEmployeeDto);
    return await this.employeeRepository.save(employee);
  }

  async findAll(): Promise<EmployeeEntity[]> {
    return await this.employeeRepository.find({
      where: { isActive: true },
    });
  }

  async findById(id: string): Promise<EmployeeEntity> {
    const employee = await this.employeeRepository.findOne({
      where: { id, isActive: true },
    });

    if (!employee) {
      throw new NotFoundException('Empleado no encontrado');
    }

    return employee;
  }

  async update(id: string, updateData: Partial<EmployeeEntity>): Promise<EmployeeEntity> {
    const employee = await this.findById(id);
    Object.assign(employee, updateData);
    return await this.employeeRepository.save(employee);
  }

  async delete(id: string): Promise<void> {
    const employee = await this.findById(id);
    employee.isActive = false;
    await this.employeeRepository.save(employee);
  }

  async findByFaceDescriptor(descriptor: number[]): Promise<EmployeeEntity | null> {
    // En producción, podrías usar una búsqueda más sofisticada
    return null;
  }
}
