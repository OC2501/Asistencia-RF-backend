import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../common/config/base.entity';
import { EmployeeEntity } from '../../employees/entities/employee.entity';
import { AttendanceType } from '../../common/enums/types';
import { Method } from '../../common/enums/method';
import { Status } from '../../common/enums/status';


@Entity('attendance_records')
export class AttendanceRecordEntity extends BaseEntity {
  @Column()
  employeeId: string;

  @ManyToOne(() => EmployeeEntity, employee => employee.attendanceRecords)
  @JoinColumn({ name: 'employeeId' })
  employee: EmployeeEntity;

  @Column({ type: 'enum', enum: AttendanceType, default: AttendanceType.ENTRY })
  type: AttendanceType;

  @Column({ type: 'enum', enum: Method, default: Method.FACIAL })
  method: Method;

  @Column({ type: 'enum', enum: Status, default: Status.ONTIME })
  status: Status;

  @Column({ type: 'timestamp' })
  timestamp: Date;

  @Column({ type: 'double precision', default: 0 })
  confidence?: number;  // Entre 0 y 1

  @Column({ type: 'text', nullable: true })
  notes?: string;
}
