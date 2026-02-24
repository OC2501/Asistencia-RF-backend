import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsOptional, IsString, MinLength } from 'class-validator';
import { UserRole } from 'src/common/enums/roles';

export class CreateAuthDto {
    @ApiProperty({ example: 'LbL0k@example.com' })
    @IsEmail()
    @MinLength(3)
    email: string;

    @ApiProperty({ example: 'password123' })
    @IsString()
    @MinLength(6)
    password: string;

    @ApiProperty({ example: 'John Doe' })
    @IsString()
    @MinLength(3)
    name: string;
    
    @ApiProperty({ example: 'Developer' })
    @IsString()
    @MinLength(3)
    position: string;

    @ApiProperty({ example: 'Development' })
    @IsString()
    @MinLength(2)
    department: string;

    @ApiProperty({ example: 'https://example.com/photo.jpg' })
    @IsString()
    @MinLength(5)
    @IsOptional()
    photoUrl?: string;

    @ApiProperty({ example: 'employee', enum: ['employee', 'admin'] })
    @IsEnum(UserRole)
    @IsOptional()
    role?: UserRole;
}