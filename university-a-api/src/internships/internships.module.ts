import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { InternshipApplication } from './entities/internship-application.entity.js';
import { InternshipsController } from './internships.controller.js';
import { InternshipsService } from './internships.service.js';
import { StudentsModule } from '../students/students.module.js';

import { INTERNSHIPS_REPOSITORY } from './internships.constants.js';
import { TypeOrmInternshipsRepository } from './repositories/typeorm-internships.repository.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([InternshipApplication]),
    StudentsModule,
  ],
  controllers: [InternshipsController],
  providers: [
    InternshipsService,
    {
      provide: INTERNSHIPS_REPOSITORY,
      useClass: TypeOrmInternshipsRepository,
    },
  ],
  exports: [InternshipsService],
})
export class InternshipsModule {}
