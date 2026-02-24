import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RecognitionService } from './recognition.service';
import { RecognitionController } from './recognition.controller';
import { EmployeesModule } from 'src/employees/employees.module';
import { RecognitionLogEntity } from './entities/recognitionlog.entity';
import { UsersModule } from 'src/users/users.module';
@Module({
  imports: [TypeOrmModule.forFeature([RecognitionLogEntity]), 
  forwardRef(() => EmployeesModule),
  forwardRef(() => UsersModule)

],
  controllers: [RecognitionController],
  providers: [RecognitionService],
  exports: [RecognitionService],

})
export class RecognitionModule {}
