
import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';

import { InternshipsService } from './internships.service.js';
import { CreateInternshipDto } from './dto/create-internship.dto.js';
import { UpdateInternshipStatusDto } from './dto/update-internship-status.dto.js';

@Controller('internships')
export class InternshipsController {
  constructor(
    private readonly internshipsService: InternshipsService,
  ) {}

  @Post()
  create(@Body() dto: CreateInternshipDto) {
    return this.internshipsService.create(dto);
  }

  @Get()
  findAll() {
    return this.internshipsService.findAll();
  }

  @Get('student/:matricula')
  findByMatricula(@Param('matricula') matricula: string) {
    return this.internshipsService.findByMatricula(matricula);
  }

  @Get(':id')
  findById(@Param('id', ParseIntPipe) id: number) {
    return this.internshipsService.findById(id);
  }

  @Patch(':id/status')
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateInternshipStatusDto,
  ) {
    return this.internshipsService.updateStatus(id, dto);
  }
}
