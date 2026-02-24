import { forwardRef, Module } from '@nestjs/common';
import { EmployeesService } from './employees.service';
import { EmployeesController } from './employees.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmployeeEntity } from './entities/employee.entity';
import { RecognitionModule } from 'src/recognition/recognition.module';
import { UsersModule } from 'src/users/users.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([EmployeeEntity]),
    forwardRef(() => RecognitionModule),
    forwardRef(() => UsersModule)
  ],
  controllers: [EmployeesController],
  providers: [EmployeesService],
  exports: [EmployeesService, 
    TypeOrmModule],
})
export class EmployeesModule {}
