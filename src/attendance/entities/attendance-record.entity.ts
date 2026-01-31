import { Entity, Column,ManyToOne, JoinTable } from 'typeorm';
import { BaseEntity } from '../../common/config/base.entity';
import { EmployeeEntity } from '../../employees/entities/employee.entity';
import { AttendanceType } from '../../common/enums/status';


@Entity('attendance_records')
export class AttendanceRecordEntity extends BaseEntity {
  @Column()
  employeeId: string;

  @ManyToOne(() => EmployeeEntity, employee => employee.attendanceRecords)
  employee: EmployeeEntity;

  @Column({ type: 'enum', enum: AttendanceType, default: AttendanceType.ENTRY })
  type: AttendanceType;

  @Column({ type: 'timestamp' })
  timestamp: Date;

  @Column({ type: 'double precision' })
  confidence: number;  // Entre 0 y 1

  @Column({ type: 'text', nullable: true })
  notes?: string;
}
