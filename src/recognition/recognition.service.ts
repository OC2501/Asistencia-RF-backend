import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EmployeeEntity } from '../employees/entities/employee.entity';
import { RecognitionLogEntity } from './entities/recognitionlog.entity';

@Injectable()
export class RecognitionService {
  private readonly logger = new Logger(RecognitionService.name);

  constructor(
    @InjectRepository(EmployeeEntity)
    private readonly employeeRepository: Repository<EmployeeEntity>,
    @InjectRepository(RecognitionLogEntity)
    private readonly logRepository: Repository<RecognitionLogEntity>,
  ) {}

  private calculateEuclideanDistance(desc1: number[], desc2: number[]): number {
    if (!Array.isArray(desc1) || !Array.isArray(desc2)) {
      this.logger.warn('calculateEuclideanDistance: descriptor no es array', { desc1, desc2 });
      throw new BadRequestException('Descriptor inválido. Asegúrate de enviar un array de números.');
    }

    if (desc1.length !== desc2.length) {
      this.logger.warn('calculateEuclideanDistance: longitudes distintas', { lenA: desc1.length, lenB: desc2.length });
      throw new BadRequestException('Los descriptores tienen longitudes diferentes.');
    }

    let sum = 0;
    for (let i = 0; i < desc1.length; i++) {
      const diff = desc1[i] - desc2[i];
      sum += diff * diff;
    }

    return Math.sqrt(sum);
  }

  async recognize(
    faceDescriptor: number[],
    threshold: number = 0.6,
  ): Promise<any> {
    if (!Array.isArray(faceDescriptor) || faceDescriptor.length === 0) {
      throw new BadRequestException('Descriptor de entrada inválido.');
    }

    const employees = await this.employeeRepository.find({ where: { isActive: true } });

    // Filtrar candidatos que tengan faceDescriptor válido
    const candidates = employees.filter(e => Array.isArray(e.faceDescriptor) && e.faceDescriptor.length > 0);

    if (candidates.length === 0) {
      this.logger.warn('recognize: no hay empleados con faceDescriptor registrado');
      throw new NotFoundException('No hay descriptores faciales registrados.');
    }

    let bestMatch: EmployeeEntity | null = null;
    let bestDistance = Infinity;

    for (const employee of candidates) {
      try {
        const distance = this.calculateEuclideanDistance(faceDescriptor, employee.faceDescriptor as number[]);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestMatch = employee;
        }
      } catch (err) {
        // Si por alguna razón un descriptor de empleado está corrupto, loguearlo y continuar
        this.logger.warn(`Error calculando distancia para empleado ${employee.id}`, err);
      }
    }

    const isMatch = bestDistance < threshold && bestMatch !== null;

    // Guardar historial del intento
    await this.logRepository.save({
      matched: isMatch,
      employeeId: isMatch && bestMatch ? bestMatch.id : undefined,
      distance: bestDistance === Infinity ? 0 : bestDistance,
      confidence: bestDistance === Infinity ? 0 : Math.max(0, 1 - bestDistance),
      // ipAddress: ... (si decides pasarla desde el controlador)
    });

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