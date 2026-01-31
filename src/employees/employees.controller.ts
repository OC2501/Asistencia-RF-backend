import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { EmployeesService } from './employees.service';
import { EmployeeEntity } from './entities/employee.entity';
import { CreateEmployeeDto } from './dto/create-employee.dto';

@Controller('employees')
export class EmployeesController {
  constructor(private readonly employeesService: EmployeesService) {}

  @Get()
  async findAll(): Promise<EmployeeEntity[]> {
    return await this.employeesService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<EmployeeEntity> {
    return await this.employeesService.findById(id);
  }

  @Post()
  async create(@Body() createEmployeeDto: CreateEmployeeDto): Promise<EmployeeEntity> {
    return await this.employeesService.create(createEmployeeDto);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateData: Partial<EmployeeEntity>,
  ): Promise<EmployeeEntity> {
    return await this.employeesService.update(id, updateData);
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<void> {
    return await this.employeesService.delete(id);
  }
}
