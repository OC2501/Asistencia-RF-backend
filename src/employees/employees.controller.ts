import { Controller, Get, Post, Patch, Delete, Body, Param, Query } from '@nestjs/common';
import { EmployeesService } from './employees.service';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { CurrentUser } from 'src/common/decorators/current-user.decorators';
import { ParseUUIDPipe } from '@nestjs/common';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { Auth } from 'src/common/decorators/auth.decorators';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UseInterceptors } from '@nestjs/common';
import { ClassSerializerInterceptor } from '@nestjs/common';

@ApiTags('Employees')
@ApiBearerAuth()
@Auth()
@UseInterceptors(ClassSerializerInterceptor)
@Controller('employees')
export class EmployeesController {
  constructor(private readonly employeesService: EmployeesService) {}

    @Post()
    @ApiOperation({ summary: 'Create a employee' })
    create(@Body() createEmployeeDto: CreateEmployeeDto) {
      return this.employeesService.create(createEmployeeDto);
    }
  
    @Get()
    @ApiOperation({ summary: 'Get all employees' })
    findAll(@Query() paginationDto: PaginationDto, @CurrentUser() user: Express.UserPayload) {
      return this.employeesService.findAll(paginationDto, user);
    }
  
    @Get(':id')
    @ApiOperation({ summary: 'Get employee by id' })
    findOne(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: Express.UserPayload) {
      return this.employeesService.findOne(id, user);
    }
  
    @Patch(':id')
    @ApiOperation({ summary: 'Update employee' })
    update(@Param('id', ParseUUIDPipe) id: string, @Body() updateEmployeeDto: UpdateEmployeeDto, @CurrentUser() user: Express.UserPayload) {
      return this.employeesService.update(id, updateEmployeeDto, user);
    }
  
    @Delete(':id')
    @ApiOperation({ summary: 'Delete employee' })
    remove(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: Express.UserPayload) {
      return this.employeesService.remove(id, user);
    }
}
