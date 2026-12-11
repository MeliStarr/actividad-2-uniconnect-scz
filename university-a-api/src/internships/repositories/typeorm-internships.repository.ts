import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { InternshipApplication } from '../entities/internship-application.entity.js';
import { InternshipsRepository } from '../interfaces/internships.repository.interface.js';

@Injectable()
export class TypeOrmInternshipsRepository implements InternshipsRepository {
  constructor(
    @InjectRepository(InternshipApplication)
    private readonly repository: Repository<InternshipApplication>,
  ) {}

  async create(
    data: Partial<InternshipApplication>,
  ): Promise<InternshipApplication> {
    const application = this.repository.create(data);
    return await this.repository.save(application);
  }

  async findAll(): Promise<InternshipApplication[]> {
    return await this.repository.find();
  }

  async findById(id: number): Promise<InternshipApplication | null> {
    return await this.repository.findOne({ where: { id } });
  }

  async findByMatricula(
    matricula: string,
  ): Promise<InternshipApplication[]> {
    return await this.repository.find({
      where: { matricula },
    });
  }

  async updateStatus(
    id: number,
    estado: 'PENDIENTE' | 'APROBADA' | 'RECHAZADA',
  ): Promise<InternshipApplication | null> {
    const application = await this.findById(id);

    if (!application) {
      return null;
    }

    application.estado = estado;

    return await this.repository.save(application);
  }

  async hasActiveApplication(matricula: string): Promise<boolean> {
    const count = await this.repository.count({
      where: [
        { matricula, estado: 'PENDIENTE' },
        { matricula, estado: 'APROBADA' },
      ],
    });

    return count > 0;
  }
}
