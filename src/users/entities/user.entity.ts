import { Column, Entity } from 'typeorm';
import { BaseEntity } from '../../common/config/base.entity';
import { UserRole } from '../../common/enums/roles';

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
}
