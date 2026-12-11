import { IsIn } from 'class-validator';

export class UpdateInternshipStatusDto {
  @IsIn(['APROBADA', 'RECHAZADA'])
  estado: 'APROBADA' | 'RECHAZADA';
}
