import { InternshipApplication } from '../entities/internship-application.entity.js';

export interface InternshipsRepository {
  create(
    data: Partial<InternshipApplication>,
  ): Promise<InternshipApplication>;

  findAll(): Promise<InternshipApplication[]>;

  findById(id: number): Promise<InternshipApplication | null>;

  findByMatricula(
    matricula: string,
  ): Promise<InternshipApplication[]>;

  updateStatus(
    id: number,
    estado: 'PENDIENTE' | 'APROBADA' | 'RECHAZADA',
  ): Promise<InternshipApplication | null>;

  hasActiveApplication(matricula: string): Promise<boolean>;
}
