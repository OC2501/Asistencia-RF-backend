import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../common/config/base.entity';
import { EmployeeEntity } from '../../employees/entities/employee.entity';

@Entity('recognition_logs')
export class RecognitionLogEntity extends BaseEntity {
  @Column({ type: 'boolean' })
  matched: boolean;

  @Column({ type: 'float', nullable: true })
  confidence: number;

  @Column({ type: 'float', nullable: true })
  distance: number;

  // Relación opcional: si hubo match, guardamos con quién
  @Column({ type: 'uuid', nullable: true })
  employeeId: string | null;

  @ManyToOne(() => EmployeeEntity, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'employeeId' })
  employee: EmployeeEntity;

  // Opcional: IP o dispositivo desde donde se hizo la petición
  @Column({ type: 'varchar', nullable: true })
  ipAddress: string;
}
