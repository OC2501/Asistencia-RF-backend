import { Entity, Column,OneToMany, JoinTable, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../common/config/base.entity';
import { AttendanceRecordEntity } from '../../attendance/entities/attendance-record.entity';
import { UserEntity } from '../../users/entities/user.entity';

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

  @Column({ nullable: true })
  photoUrl?: string;

  @Column('float8', { array: true, nullable: true })
  faceDescriptor?: number[];  // Array de 128 números

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  registeredAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  lastAttendance: Date;

  @OneToMany(() => AttendanceRecordEntity, record => record.employee, { cascade: true })
  attendanceRecords: AttendanceRecordEntity[];

  @ManyToOne(() => UserEntity, user => user.employees)
  @JoinTable( { name: 'user_id' } )
  user: UserEntity;
}
