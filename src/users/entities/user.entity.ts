import { Column, Entity, OneToMany } from 'typeorm';
import { BaseEntity } from '../../common/config/base.entity';
import { UserRole } from '../../common/enums/roles';
import { EmployeeEntity } from '../../employees/entities/employee.entity';

@Entity('users')
export class UserEntity extends BaseEntity {
      @Column({ type: 'varchar', length: 255})
      name: string;

      @Column({ type: 'varchar', length: 255})
      email: string;

      @Column({ type: 'varchar', length: 255})
      password: string;

      @Column({ type: 'enum', enum: UserRole, default: UserRole.USER })
      role: UserRole = UserRole.USER;
      
      @Column({ type: 'varchar', length: 255 })
      position: string;
      
      @Column({ type: 'varchar', length: 255 })
      department: string;

      @Column({ type: 'varchar', length: 255, nullable: true })
      photoUrl?: string;

      @OneToMany(() => EmployeeEntity, employee => employee.user, { cascade: true })
      employees: EmployeeEntity[]

}
