import { forwardRef, Module } from '@nestjs/common';
import { RecognitionService } from './recognition.service';
import { RecognitionController } from './recognition.controller';
import { EmployeesModule } from 'src/employees/employees.module';

@Module({
  imports: [forwardRef(() => EmployeesModule)],
  controllers: [RecognitionController],
  providers: [RecognitionService],
  exports: [RecognitionService],
})
export class RecognitionModule {}
