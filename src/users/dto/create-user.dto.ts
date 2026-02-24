import { IsEmail, IsNotEmpty,IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateUserDto {

        @ApiProperty({ example: 'John Doe' })
        @IsNotEmpty()
        @IsString()
        name: string;

        @ApiProperty({ example: 'LbL0k@example.com' })
        @IsNotEmpty()
        @IsEmail()
        email: string;

        @ApiProperty({ example: 'password123' })
        @IsNotEmpty()
        @IsString()
        password: string;

        @ApiProperty({ example: 'Developer' })
        @IsNotEmpty()
        @IsString()
        position: string;

        @ApiProperty({ example: 'Engineering' })
        @IsNotEmpty()
        @IsString()
        department: string;
}
