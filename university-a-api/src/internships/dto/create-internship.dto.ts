
import {
  IsString,
  IsNotEmpty,
  IsNumber,
  Min,
  Max,
  IsIn,
} from 'class-validator';

export class CreateInternshipDto {
  @IsString()
  @IsNotEmpty()
  matricula: string;

  @IsString()
  @IsNotEmpty()
  empresa: string;

  @IsString()
  @IsNotEmpty()
  area: string;

  @IsNumber()
  @Min(120)
  @Max(480)
  horas: number;

  @IsIn(['PRESENCIAL', 'REMOTA', 'HIBRIDA'])
  modalidad: 'PRESENCIAL' | 'REMOTA' | 'HIBRIDA';
}
