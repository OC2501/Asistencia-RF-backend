import { forwardRef, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EmployeeEntity } from '../employees/entities/employee.entity';
import { EmployeesService } from 'src/employees/employees.service';

@Injectable()
export class RecognitionService {
  constructor(
    @InjectRepository(EmployeeEntity)
    private readonly employeeRepository: Repository<EmployeeEntity>,
    
    // Si también usas el servicio de empleados:
    @Inject(forwardRef(() => EmployeesService))
    private readonly employeesService: EmployeesService,
  ) {}

  /**
   * Calcular distancia euclidiana entre dos descriptores
   */
  private calculateEuclideanDistance(desc1: number[], desc2: number[]): number {
    if (desc1.length !== desc2.length) {
      throw new Error('Descriptors must have same length');
    }

    let sum = 0;
    for (let i = 0; i < desc1.length; i++) {
      const diff = desc1[i] - desc2[i];
      sum += diff * diff;
    }

    return Math.sqrt(sum);
  }

  /**
   * Reconocer un empleado por su descriptor facial
   */
  async recognize(
    faceDescriptor: number[],
    threshold: number = 0.6,
  ): Promise<any> {
    // Obtener todos los empleados activos
    const employees = await this.employeeRepository.find({
      where: { isActive: true },
    });

    if (employees.length === 0) {
      throw new NotFoundException('No hay empleados registrados');
    }

    let bestMatch: EmployeeEntity | null = null;
    let bestDistance = Infinity;

    // Comparar con cada empleado
    for (const employee of employees) {
      const distance = this.calculateEuclideanDistance(
        faceDescriptor,
        employee.faceDescriptor,
      );

      if (distance < bestDistance) {
        bestDistance = distance;
        bestMatch = employee;
      }
    }

    const isMatch = bestDistance < threshold && bestMatch !== null;

    return {
      matched: isMatch,
      ...(isMatch && bestMatch && {
        employeeId: bestMatch.id,
        employeeName: bestMatch.name,
      }),
      distance: bestDistance,
      confidence: Math.max(0, 1 - bestDistance),
    };
  }

  /**
   * Verificar si dos descriptores coinciden
   */
  async compare(
    descriptor1: number[],
    descriptor2: number[],
    threshold: number = 0.6,
  ): Promise<any> {
    const distance = this.calculateEuclideanDistance(descriptor1, descriptor2);
    const isMatch = distance < threshold;

    return {
      isMatch,
      distance,
      confidence: Math.max(0, 1 - distance),
    };
  }
}
