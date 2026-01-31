import { IsString, IsEmail, IsArray, IsNumber, Length } from 'class-validator';

export class CreateEmployeeDto {
  @IsString()
  @Length(3, 100)
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @Length(5, 20)
  documentId: string;

  @IsString()
  @Length(2, 50)
  department: string;

  @IsString()
  @Length(2, 100)
  position: string;

  @IsArray()
  @IsNumber({}, { each: true })
  faceDescriptor: number[];  // Array de 128 números
}
