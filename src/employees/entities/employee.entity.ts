import { Entity, Column,OneToMany, JoinTable } from 'typeorm';
import { BaseEntity } from '../../common/config/base.entity';
import { AttendanceRecordEntity } from '../../attendance/entities/attendance-record.entity';

@Entity('employee')
export class EmployeeEntity extends BaseEntity {
  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column({ unique: true })
  documentId: string;

  @Column()
  department: string;

  @Column()
  position: string;

  @Column('float8', { array: true })
  faceDescriptor: number[];  // Array de 128 números

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  registeredAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  lastAttendance: Date;

  @OneToMany(() => AttendanceRecordEntity, record => record.employee, { cascade: true })
  attendanceRecords: AttendanceRecordEntity[];
}
