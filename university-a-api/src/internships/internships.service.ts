import {
  Injectable,
  Inject,
  BadRequestException,
  NotFoundException,
  ConflictException,
  UnprocessableEntityException,
} from '@nestjs/common';

import { INTERNSHIPS_REPOSITORY } from './internships.constants.js';
import type { InternshipsRepository } from './interfaces/internships.repository.interface.js';
import { CreateInternshipDto } from './dto/create-internship.dto.js';
import { UpdateInternshipStatusDto } from './dto/update-internship-status.dto.js';
import { StudentsService } from '../students/students.service.js';

@Injectable()
export class InternshipsService {
  constructor(
    @Inject(INTERNSHIPS_REPOSITORY)
    private readonly internshipsRepository: InternshipsRepository,

    private readonly studentsService: StudentsService,
  ) {}

  // Crear solicitud de pasantia
  async create(dto: CreateInternshipDto) {
    if (!dto.empresa.trim() || !dto.area.trim()) {
      throw new BadRequestException(
        'La empresa y el área son obligatorias',
      );
    }

    if (dto.horas < 120 || dto.horas > 480) {
      throw new BadRequestException(
        'Las horas deben estar entre 120 y 480',
      );
    }

    const student = await this.studentsService.findByMatricula(
      dto.matricula,
    );

    if (!student) {
      throw new NotFoundException(
        'Estudiante no encontrado',
      );
    }

    if (student.estado !== 'ACTIVO') {
      throw new UnprocessableEntityException(
        'El estudiante debe estar activo',
      );
    }

    if (student.semestre < 5) {
      throw new UnprocessableEntityException(
        'El estudiante debe estar como mínimo en quinto semestre',
      );
    }

    if (student.promedio < 80) {
      throw new UnprocessableEntityException(
        'El promedio mínimo requerido es 80',
      );
    }

    const existing =
      await this.internshipsRepository.hasActiveApplication(
        dto.matricula,
      );

    if (existing) {
      throw new ConflictException(
        'El estudiante ya tiene una solicitud pendiente o aprobada',
      );
    }

    return this.internshipsRepository.create({
      ...dto,
      estado: 'PENDIENTE',
    });
  }

  // Listar todas las solicitudes
  findAll() {
    return this.internshipsRepository.findAll();
  }

  // Buscar solicitud por ID
  async findById(id: number) {
    const application =
      await this.internshipsRepository.findById(id);

    if (!application) {
      throw new NotFoundException(
        'Solicitud de pasantía no encontrada',
      );
    }

    return application;
  }

  // Buscar solicitudes por matrícula
  async findByMatricula(matricula: string) {
    const student =
      await this.studentsService.findByMatricula(matricula);

    if (!student) {
      throw new NotFoundException(
        'Estudiante no encontrado',
      );
    }

    return this.internshipsRepository.findByMatricula(
      matricula,
    );
  }

  // Actualizar estado de solicitud
  async updateStatus(
    id: number,
    dto: UpdateInternshipStatusDto,
  ) {
    const application = await this.findById(id);

    if (application.estado !== 'PENDIENTE') {
      throw new BadRequestException(
        'Solo se pueden actualizar solicitudes pendientes',
      );
    }

    return this.internshipsRepository.updateStatus(
      id,
      dto.estado,
    );
  }
}
