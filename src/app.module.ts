import { Module } from '@nestjs/common';
import { EmployeesModule } from './employees/employees.module';
import { AttendanceModule } from './attendance/attendance.module';
import { RecognitionModule } from './recognition/recognition.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceConfig } from './common/config/data.source';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';


@Module({
  imports: [

    TypeOrmModule.forRoot(DataSourceConfig),
    
    EmployeesModule, 
    AttendanceModule, 
    RecognitionModule, 
    UsersModule,
    AuthModule

  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
